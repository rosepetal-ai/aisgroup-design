# Utilidades comunes: esculpido por SDF, pintado por vertice, ojos, tubos, pelo, escena y render.
# Convencion: arriba = +Z, el suelo es z=0 y (salvo que se indique) el personaje mira hacia -Y.
import bpy, bmesh, sys, os, math
import numpy as np
from contextlib import contextmanager
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
HERE=os.path.dirname(os.path.abspath(__file__))
_a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
RES=int(_a[0]) if _a else 500; SPP=int(_a[1]) if len(_a)>1 else 24
VIEWS=_a[2].split(',') if len(_a)>2 else ['hero']
FINO=float(_a[3]) if len(_a)>3 else 1.0      # factor de tamano de voxel (1 = calidad final)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
col=bpy.data.collections.new('Personaje'); sc.collection.children.link(col)
esc=bpy.data.collections.new('Escenario'); sc.collection.children.link(esc)
PARENT=[None]; BV={}
rad=math.radians
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return np.array([x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c])
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def suav(x,xs,ys):
    """interpolacion con tangente horizontal en cada nodo"""
    i=np.clip(np.searchsorted(xs,x)-1,0,len(xs)-2); xs=np.array(xs,float); ys=np.array(ys,float); t=np.clip((x-xs[i])/(xs[i+1]-xs[i]),0,1); return ys[i]+(ys[i+1]-ys[i])*t*t*(3-2*t)
def iris(capas,off=(0,0),fondo='FFFFFF',borde=None,parpado=0):
    """colorea un ojo con iris descentrado; borde=(radio,color)"""
    def fn(u,w,k):
        s=np.hypot(u-off[0],w-off[1]); k=np.tile(lin(fondo),(len(u),1))
        for r,h in reversed(capas): k=k+(lin(h)-k)*sm(r+.012,r-.012,s)[:,None]
        if borde: q=np.hypot(u,w); k=k+(lin(borde[1])-k)*sm(borde[0]-.015,borde[0]+.015,q+parpado*np.maximum(w,0))[:,None]
        return k
    return fn
_IM={}
def muestra(f,u,v):
    """color lineal de una imagen de texturas/ en coordenadas 0..1 (v hacia arriba)"""
    if f not in _IM:
        im=bpy.data.images.load(HERE+'/texturas/'+f,check_existing=True); w,h=im.size; a=np.empty(w*h*4,np.float32); im.pixels.foreach_get(a); a=a.reshape(h,w,4)[...,:3]; _IM[f]=np.where(a<.04045,a/12.92,((a+.055)/1.055)**2.4); bpy.data.images.remove(im)
    a=_IM[f]; h,w=a.shape[:2]; return a[np.clip((v*h).astype(int),0,h-1),np.clip((u*w).astype(int),0,w-1)]
def irisfoto(r=.7,off=(0,0),osc=0,fondo='F6FAFF',borde=(.93,'16224A'),pupila=None,img='iris.png'):
    """iris con la textura generada; r = radio del iris relativo al ojo"""
    def fn(u,w,k):
        x,y=(u-off[0])/r,(w-off[1])/r; s=np.hypot(x,y); k=np.tile(lin(fondo),(len(u),1)); q=.5*(1 if not pupila else 1)
        t=np.where(s<(pupila or .46),s*.46/(pupila or .46),.46+(s-(pupila or .46))*(.54/(1-(pupila or .46)))) if pupila else s; e=t/np.maximum(s,1e-6)*.49
        c=muestra(img,.5+x*e,.5+y*e); c=c*(1-osc*np.clip(.75+.55*y,0,1)[:,None]*np.array([1,.8,.45])); a=sm(1.0,.96,s)[:,None]; k=k*(1-a)+c*a; b=(np.abs(s-1)<.045)*1.; k=k+(lin('0B1B4C')-k)*(b*.85)[:,None]
        if borde: k=k+(lin(borde[1])-k)*sm(borde[0]-.012,borde[0]+.012,np.hypot(u,w))[:,None]
        return k
    return fn
def parche(name,o,P,m,fn,d=(0,-1,0),off=.006,n=26,k=160):
    """calcomania: contorno (x,z) relleno y pegado a la superficie; fn(x,z)->color"""
    P=np.array(P); P=curva(np.c_[np.vstack([P,P[:1]]),np.zeros(len(P)+1)],k)[:-1,:2] if len(P)<k else P; c=P.mean(0); V=[];K=[]
    for s in np.linspace(.01,1,n): q=c+(P-c)*s; V.append(pega(o,np.c_[q[:,0],0*q[:,0],q[:,1]],d,off*(1 if s<.97 else -.5))); K.append(fn(q[:,0],q[:,1]))
    _,F=anillos(V,False); return fixn(add(name,np.vstack(V),F,m,vc=np.vstack(K)))
def boca_abierta(name,o,P,oscuro='3A0F22',lengua='E0707C',tl=(0,0,.1,.06),d=(0,-1,0),off=.006,dientes=None):
    """boca abierta con lengua (cx,cz,rx,rz) y dientes opcionales hasta z"""
    def fn(x,z):
        k=np.tile(lin(oscuro),(len(x),1)); t=sm(1.06,.94,np.hypot((x-tl[0])/tl[2],(z-tl[1])/tl[3]))[:,None]; k=k*(1-t)+lin(lengua)*t
        if dientes is not None: t=sm(dientes-.004,dientes+.004,z)[:,None]; k=k*(1-t)+lin('FFFFFF')*t
        return k
    return parche(name,o,P,mat('Boca_interior',vcol=True,rough=.4,emit=.08),fn,d,off)
def hacia(z,palma=(0,-1,0)):
    """giro (grados) que lleva +Z a z y la palma (-Y) hacia palma"""
    from mathutils import Matrix
    z=np.array(z,float); z/=np.linalg.norm(z); y=-np.array(palma,float); y-=z*(y@z); y/=np.linalg.norm(y); x=np.cross(y,z); return [math.degrees(q) for q in Matrix(np.stack([x,y,z],1)).to_euler()]
def matala(name,img,alfa=.22,fuerza=1.,tinte='0E7FD0'):
    """membrana translucida con circuitos luminosos"""
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(HERE+'/texturas/'+img,check_existing=True); t.extension='EXTEND'
    r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.03; r.color_ramp.elements[1].position=.45; r.color_ramp.elements[0].color=(alfa,)*3+(1,); nt.links.new(t.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Alpha'])
    c=nt.nodes.new('ShaderNodeValToRGB'); c.color_ramp.elements[0].position=.03; c.color_ramp.elements[1].position=.6; c.color_ramp.elements[0].color=(*lin(tinte),1); c.color_ramp.elements[1].color=(*lin('7FF4FF'),1); nt.links.new(t.outputs[0],c.inputs[0]); nt.links.new(c.outputs[0],b.inputs['Base Color']); nt.links.new(c.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=fuerza; b.inputs['Roughness'].default_value=.2; return m
def rot(r): return np.array(Euler([rad(q) for q in r]).to_matrix())

# ---------- materiales ----------
_M={}
def mat(name,hexc='FFFFFF',rough=.55,bump=0,scale=50,sheen=0,coat=0,sss=0,emit=0,vcol=False,img=None,metal=0,alpha=1,spec=None,kind='noise'):
    if name in _M: return _M[name]
    m=_M[name]=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree
    b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); c=(*lin(hexc),1); I=b.inputs
    I['Base Color'].default_value=c; m.diffuse_color=c; I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['Sheen Weight'].default_value=sheen; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.06; I['Alpha'].default_value=alpha
    if spec is not None: I['Specular IOR Level'].default_value=spec
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Scale'].default_value=.06; I['Subsurface Radius'].default_value=(1,.5,.3)
    if emit: I['Emission Color'].default_value=c; I['Emission Strength'].default_value=emit
    if vcol:
        v=nt.nodes.new('ShaderNodeAttribute'); v.attribute_name='Col'; nt.links.new(v.outputs['Color'],I['Base Color'])
        if emit: nt.links.new(v.outputs['Color'],I['Emission Color'])
    if img:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(HERE+'/texturas/'+img,check_existing=True); t.extension='EXTEND'; nt.links.new(t.outputs[0],I['Base Color'])
        if emit: nt.links.new(t.outputs[0],I['Emission Color'])
    if bump:
        tc=nt.nodes.new('ShaderNodeTexCoord'); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.012
        if kind=='noise': n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Detail'].default_value=4; out=n.outputs[0]
        else: n=nt.nodes.new('ShaderNodeTexVoronoi'); n.feature='DISTANCE_TO_EDGE'; out=n.outputs[0]
        n.inputs['Scale'].default_value=scale; nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        if kind!='noise':
            r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[1].position=.12; nt.links.new(out,r.inputs[0]); out=r.outputs[0]
        nt.links.new(out,bp.inputs['Height']); nt.links.new(bp.outputs[0],I['Normal'])
    return m
def piel(name='Piel',**k): return mat(name,vcol=True,**k)

# ---------- objetos ----------
def link(o,c=None):
    (c or col).objects.link(o)
    if c is None and PARENT[0]: o.parent=PARENT[0]
    return o
def add(name,V,F,m,smooth=True,vc=None,c=None):
    me=bpy.data.meshes.new(name); V=np.asarray(V,float)
    if isinstance(F,np.ndarray):
        me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel()); k=F.shape[1]
        me.loops.add(F.size); me.loops.foreach_set('vertex_index',F.ravel().astype(np.int32))
        me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype=np.int32)); me.update(calc_edges=True); me.validate()
    else: me.from_pydata(V.tolist(),[],F); me.update()
    if vc is not None: me.color_attributes.new('Col','FLOAT_COLOR','POINT').data.foreach_set('color',np.c_[vc,np.ones(len(vc))].ravel().astype(np.float32))
    if smooth: me.shade_smooth()
    me.materials.append(m); return link(bpy.data.objects.new(name,me),c)
def fixn(o):
    b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(o.data); b.free(); return o
@contextmanager
def grupo(name,loc=(0,0,0),r=(0,0,0),s=1):
    e=bpy.data.objects.new(name,None); e.empty_display_size=.3; link(e); e.location=loc; e.rotation_euler=[rad(q) for q in r]; e.scale=(s,)*3 if np.isscalar(s) else s
    old=PARENT[0]; PARENT[0]=e
    try: yield e
    finally: PARENT[0]=old

# ---------- primitivas SDF: (funcion, min, max) ----------
def E(c,r,ro=(0,0,0)):
    c=np.array(c,float); r=np.array(r if np.ndim(r) else (r,)*3,float); R=rot(ro)
    def f(P):
        q=(P-c)@R; k0=np.sqrt(((q/r)**2).sum(1))+1e-9; k1=np.sqrt(((q/r**2)**2).sum(1))+1e-9; return k0*(k0-1)/k1
    e=np.sqrt(((R*r)**2).sum(1)); return f,c-e,c+e
def C(pts,rs):
    pts=np.array(pts,float); rs=np.array(rs if np.ndim(rs) else [rs]*len(pts),float)
    def f(P):
        d=np.full(len(P),9.)
        for a,b,ra,rb in zip(pts[:-1],pts[1:],rs[:-1],rs[1:]):
            ab=b-a; t=np.clip(((P-a)@ab)/(ab@ab+1e-12),0,1); d=np.minimum(d,np.linalg.norm(P-a-t[:,None]*ab,axis=1)-(ra+(rb-ra)*t))
        return d
    return f,(pts-rs[:,None]).min(0),(pts+rs[:,None]).max(0)
def B(c,h,r=.03,ro=(0,0,0)):
    c=np.array(c,float); h=np.array(h,float)-r; R=rot(ro)
    def f(P): q=np.abs((P-c)@R)-h; return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)-r
    e=np.abs(R)@(h+r); return f,c-e,c+e
def S(p,c,s):
    """escala una primitiva respecto a c"""
    f,a,b=p; c=np.array(c,float); s=np.array(s,float)
    return (lambda P:f((P-c)/s+c)*s.min()),(a-c)*s+c,(b-c)*s+c
def RT(p,c,ro):
    """rota una primitiva alrededor de c"""
    f,a,b=p; c=np.array(c,float); R=rot(ro); q=np.array([[x,y,z] for x in(a[0],b[0]) for y in(a[1],b[1]) for z in(a[2],b[2])])
    q=(q-c)@R.T+c; return (lambda P:f((P-c)@R+c)),q.min(0),q.max(0)
def AND(*ps):
    f0,a,b=ps[0]; fs=[p[0] if isinstance(p,tuple) else p for p in ps]
    return (lambda P:np.maximum.reduce([f(P) for f in fs])),a,b
def mx(p):
    """copia especular en X"""
    f,a,b=p; g=np.array([-1,1,1]); return (lambda P:f(P*g)),np.array([-b[0],a[1],a[2]]),np.array([-a[0],b[1],b[2]])
def I2(prim,k,c): return [(prim,k,c),(mx(prim),k,c)]     # par simetrico
def curva(pts,k=40,rs=None):
    p=np.array(pts,float); p=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); n=len(pts)-1; out=[]
    for s in np.linspace(0,n-1e-6,k):
        i=int(s); t=s-i; a,b,c,d=p[i:i+4]; out.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    out=np.array(out); return (out,np.interp(np.linspace(0,n,k),range(n+1),rs)) if rs is not None else out

def trz(t,f=lambda x,y:(x,y),k=14):
    """contorno: 'x,y x,y | x,y ...' ; cada tramo entre barras es una curva suave y las barras son esquinas"""
    out=[]
    for g in t.split('|'):
        p=[tuple(map(float,q.split(','))) for q in g.split()]
        if out and p: p=[out[-1]]+p if np.hypot(*(np.array(out[-1])-p[0]))>1e-6 else p
        if len(p)<2: continue
        c=np.array(p) if len(p)==2 else curva(np.c_[p,np.zeros(len(p))],k*(len(p)-1))[:,:2]; out+= [tuple(q) for q in (c if not out else c[1:])]
    if np.hypot(*(np.array(out[0])-out[-1]))<1e-6: out=out[:-1]
    return np.array([f(*q) for q in out])
def sd2(A,P):
    """distancia con signo (negativa dentro) de puntos 2D al poligono P"""
    out=np.empty(len(A)); a=P; b=np.roll(P,-1,0); e=b-a; L=(e**2).sum(1)+1e-12
    for i in range(0,len(A),40000):
        q=A[i:i+40000,None]-a[None]; t=np.clip((q*e).sum(2)/L,0,1); d=np.sqrt(((q-t[...,None]*e)**2).sum(2).min(1))
        y=A[i:i+40000,1][:,None]; x=A[i:i+40000,0][:,None]; c=((a[:,1]>y)!=(b[:,1]>y))&(x<(b[:,0]-a[:,0])*(y-a[:,1])/(b[:,1]-a[:,1]+1e-15)+a[:,0]); out[i:i+40000]=np.where(c.sum(1)%2,-d,d)
    return out
def POLI(P,T,w,y0=0,ejes=(0,2),yf=None):
    """contorno inflado como un cojin; ejes = plano del dibujo; T = semigrosor, w = ancho del bisel"""
    P=np.array(P); u,v=ejes; n=3-u-v; g=(lambda p:yf(p)) if yf else (lambda p:y0)
    def f(p): d=-sd2(p[:,[u,v]],P); q=np.maximum(w-d,0)/w; return (np.sqrt(q*q+((p[:,n]-g(p))/T)**2)-1)*min(w,T)
    lo=np.zeros(3);hi=np.zeros(3); lo[[u,v]]=P.min(0); hi[[u,v]]=P.max(0)
    if yf:
        z=np.zeros((len(P),3)); z[:,[u,v]]=P; h=yf(z); lo[n],hi[n]=h.min()-T,h.max()+T
    else: lo[n],hi[n]=y0-T,y0+T
    return f,lo,hi
def zona(P,ejes=(0,2),extra=None):
    """region de pintura: proyeccion de un contorno"""
    P=np.array(P); return lambda p:np.maximum(sd2(p[:,list(ejes)],P),extra(p)) if extra else sd2(p[:,list(ejes)],P)
def grad(a,b,cs,ejes=(0,2)):
    """color degradado de a hacia b"""
    a=np.array(a,float); d=np.array(b,float)-a; L=(d**2).sum(); K=np.array([lin(c) for c in cs]); xs=np.linspace(0,1,len(cs))
    return lambda p:(lambda t:np.stack([np.interp(t,xs,K[:,i]) for i in range(3)],1))(np.clip(((p[:,list(ejes)]-a)@d)/L,0,1))
class Vista:
    """convierte pixeles de la referencia a coordenadas 3D segun el angulo de camara del original"""
    def __init__(s,yaw,X0,Y0,u): s.y=rad(yaw); s.X0,s.Y0,s.u=X0,Y0,u
    def __call__(s,X,Y,d=0): a=(X-s.X0)/s.u; return np.array([math.cos(s.y)*a+math.sin(s.y)*d,math.sin(s.y)*a-math.cos(s.y)*d,(s.Y0-Y)/s.u])
def nets(F,org,h):
    s=F<0; nx,ny,nz=F.shape; c=np.zeros((nx-1,ny-1,nz-1),np.int8)
    for i in(0,1):
        for j in(0,1):
            for k in(0,1): c+=s[i:nx-1+i,j:ny-1+j,k:nz-1+k]
    ce=np.argwhere((c>0)&(c<8)); idx=np.full(c.shape,-1,np.int64); idx[tuple(ce.T)]=np.arange(len(ce))
    acc=np.zeros((len(ce),3)); cnt=np.zeros(len(ce)); cor=np.array([[i,j,k] for i in(0,1) for j in(0,1) for k in(0,1)])
    for a in range(8):
        for b in range(a+1,8):
            if np.abs(cor[a]-cor[b]).sum()!=1: continue
            fa=F[tuple((ce+cor[a]).T)]; fb=F[tuple((ce+cor[b]).T)]; m=(fa<0)!=(fb<0); t=fa[m]/(fa[m]-fb[m])
            acc[m]+=cor[a]+t[:,None]*(cor[b]-cor[a]); cnt[m]+=1
    V=org+h*(ce+acc/cnt[:,None]); Q=[]
    for ax in range(3):
        u,v=(ax+1)%3,(ax+2)%3; A=np.moveaxis(s,ax,0); d=np.argwhere(A[:-1]!=A[1:]); pos=np.zeros_like(d); pos[:,ax]=d[:,0]
        rest=[q for q in range(3) if q!=ax]; pos[:,rest[0]]=d[:,1]; pos[:,rest[1]]=d[:,2]
        ok=(pos[:,u]>0)&(pos[:,v]>0)&(pos[:,u]<F.shape[u]-1)&(pos[:,v]<F.shape[v]-1); pos=pos[ok]; ins=s[tuple(pos.T)]
        eu=np.eye(3,dtype=int)[u]; ev=np.eye(3,dtype=int)[v]
        q=np.stack([idx[tuple((pos-o).T)] for o in (eu+ev,ev,0*eu,eu)],1); q[~ins]=q[~ins][:,::-1]; Q.append(q)
    return V,np.vstack(Q)
def esculpe(name,items,m,vox=.016,paint=(),suave=2,soft=1.0):
    """items: (prim, mezcla, color[, '-']) ; paint: (sdf(P) o prim, color)"""
    vox=vox*FINO; pos=[i for i in items if len(i)<4]
    lo=np.min([i[0][1] for i in pos],0)-3*vox; hi=np.max([i[0][2] for i in pos],0)+3*vox; n=np.ceil((hi-lo)/vox).astype(int)+1
    F=np.full(n,1.,np.float32); ax=[lo[i]+vox*np.arange(n[i]) for i in range(3)]
    for it in items:
        (f,a,b),k=it[0],it[1]; g=k+3*vox; i0=np.clip(((a-g-lo)/vox).astype(int),0,n-1); i1=np.clip(np.ceil((b+g-lo)/vox).astype(int)+1,1,n)
        if (i1<=i0).any(): continue
        sl=tuple(slice(p,q) for p,q in zip(i0,i1)); G=np.stack(np.meshgrid(*[ax[i][sl[i]] for i in range(3)],indexing='ij'),-1); d=f(G.reshape(-1,3)).reshape(G.shape[:3]); O=F[sl]
        if len(it)>3: d=-d; h=np.maximum(k-np.abs(O-d),0)/max(k,1e-6); F[sl]=np.maximum(O,d)+h*h*k/4
        else: h=np.maximum(k-np.abs(O-d),0)/max(k,1e-6); F[sl]=np.minimum(O,d)-h*h*k/4
    V,Q=nets(F,lo,vox); ed=np.vstack([Q[:,[0,1]],Q[:,[1,2]],Q[:,[2,3]],Q[:,[3,0]]])
    for _ in range(suave):
        c=np.bincount(ed[:,0],minlength=len(V)); V=.5*V+.5*np.stack([np.bincount(ed[:,0],V[ed[:,1],i],len(V)) for i in range(3)],1)/np.maximum(c,1)[:,None]
    D=np.stack([(-i[0][0](V) if len(i)>3 else i[0][0](V)) if not(len(i)>3 and i[2] is None) else np.full(len(V),9.) for i in items],1)
    for j,i in enumerate(items):
        if len(i)>3 and i[2] is not None: D[:,j]=np.where(D[:,j]>-1.5*vox,-9,9)      # interior de los huecos
    W=np.exp(-np.clip((D-D.min(1)[:,None])/(.6*vox*soft),0,60)); cols=np.array([lin(i[2] or 'FFFFFF') for i in items]); K=(W@cols)/W.sum(1)[:,None]
    prof=np.full(len(V),1.)
    for i in pos:      # profundidad respecto a la forma sin huecos
        d=i[0][0](V); k=i[1]; g=np.maximum(k-np.abs(prof-d),0)/max(k,1e-6); prof=np.minimum(prof,d)-g*g*k/4
    for p in paint:
        f=p[0][0] if isinstance(p[0],tuple) else p[0]; w=sm(.6*vox*soft,-.6*vox*soft,f(V))[:,None]; K=K*(1-w)+(p[1](V) if callable(p[1]) else lin(p[1]))*w
    for j,i in enumerate(items):
        if len(i)>3 and i[2] is not None: w=(sm(-.5*vox,-1.8*vox,prof)*(i[0][0](V)<2*vox))[:,None]; K=K*(1-w)+lin(i[2])*w
    o=add(name,V,Q,m,vc=K); BV[o.name]=BVHTree.FromPolygons(V.tolist(),Q.tolist()); return o

# ---------- otras piezas ----------
def anillos(R,cap=True):
    n=len(R[0]); V=[p for r in R for p in r]; F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(R)-1) for j in range(n)]
    if cap: F+= [tuple(range(n))[::-1],tuple((len(R)-1)*n+j for j in range(n))]
    return V,F
def base(d,up=(0,0,1),roll=0):
    """ejes (u derecha, w arriba, d hacia fuera)"""
    d=Vector(d).normalized(); u=Vector(up).cross(d); u.normalize(); w=d.cross(u); q=rad(roll); return np.array([u*math.cos(q)+w*math.sin(q),w*math.cos(q)-u*math.sin(q),d])
def torno(name,prof,c,d,m,N=96,sub=1,esc_=(1,1),roll=0):
    A=base(d,roll=roll); c=np.array(c,float); R=[[c+(r*esc_[0]*math.cos(t))*A[0]+(r*esc_[1]*math.sin(t))*A[1]+h*A[2] for t in np.linspace(0,2*np.pi,N,endpoint=False)] for r,h in prof]
    o=fixn(add(name,*anillos(R,False),m))
    if sub: s=o.modifiers.new('Subdiv','SUBSURF'); s.levels=s.render_levels=sub
    return o
def ojo(name,c,d,r,capas,dome=.35,esc_=(1,1),brillos=(),m=None,fn=None,roll=0,fino=False):
    """disco abombado; capas=[(radio relativo hasta el que llega,color)]; brillos=[(u,w,ru,rw,color)] relativos"""
    A=base(d,roll=roll); c=np.array(c,float); q=set(np.linspace(.002,1,110 if fino else 26))
    for a,_ in capas: q|={max(a-.006,.003),min(a+.006,1)}
    q=sorted(q); N=360 if fino else 96; t=np.linspace(0,2*np.pi,N,endpoint=False); hh=lambda s:dome*r*(1-s*s); V=[];K=[]
    for s in q:
        u,w=s*np.cos(t),s*np.sin(t); V.append(c+(u*r*esc_[0])[:,None]*A[0]+(w*r*esc_[1])[:,None]*A[1]+hh(s)*A[2])
        cc=lin(next((h for a,h in capas if s<=a+.001),capas[-1][1])); k=np.tile(cc,(N,1)); K.append(fn(u,w,k) if fn else k)
    _,F=anillos(V,False); o=fixn(add(name,np.vstack(V),F,m or mat('Ojo',vcol=True,rough=.18,coat=.25,emit=.12,spec=.2),vc=np.vstack(K)))
    for i,b in enumerate(brillos):
        u0,w0,ru,rw,h=b; R=[]
        for s in (.02,.5,.85,1):
            uu=u0+ru*s*np.cos(t[::4]); ww=w0+rw*s*np.sin(t[::4]); hq=hh(np.hypot(uu,ww))+.012*r*(1.3-s*s)
            R.append(c+(uu*r*esc_[0])[:,None]*A[0]+(ww*r*esc_[1])[:,None]*A[1]+hq[:,None]*A[2])
        fixn(add(f'{name}_brillo{i+1}',*anillos(R),mat('Brillo_'+h,h,.4,emit=.55)))
    return o
def tubo(name,P,rs,m,flat=1,N=16,cierra=False,normal=(0,1,0)):
    P=np.array(P,float); rs=np.full(len(P),rs) if np.isscalar(rs) else np.asarray(rs); T=np.gradient(P,axis=0); R=[]
    if cierra: T[0]=T[-1]=P[1]-P[-2]
    for p,t,q in zip(P,T,rs):
        t=t/(np.linalg.norm(t)+1e-9); y=np.array(normal,float); y=y-t*(y@t)
        if np.linalg.norm(y)<.05: y=np.array([.3,.2,1.]); y=y-t*(y@t)
        y/=np.linalg.norm(y); b=np.cross(t,y); R.append([p+q*(math.cos(k)*b+flat*math.sin(k)*y) for k in np.linspace(0,2*np.pi,N,endpoint=False)])
    return fixn(add(name,*anillos(R,not cierra),m))
def pega(o,P,d,off=0):
    """proyecta puntos sobre o mirando contra la direccion d"""
    b=BV[o.name] if not isinstance(o,(list,tuple)) else None; d=Vector(d).normalized(); out=[]; last=None
    for p in P:
        hs=[h[0] for h in ((BV[q.name] if b is None else b).ray_cast(Vector(p)+d*6,-d) for q in (o if b is None else [o])) if h[0]]
        q=max(hs,key=lambda v:v@d) if hs else (Vector(p)-d*(Vector(p)@d)+d*last if last is not None else Vector(p)); last=q@d; out.append(q+d*off)
    return np.array(out)
def normal(o,p,d):
    """punto y normal de la superficie vista desde d"""
    d=Vector(d).normalized(); h=BV[o.name].ray_cast(Vector(p)+d*6,-d); return np.array(h[0]),np.array(h[1])
def trazo(name,o,pts,r,m,d=(0,-1,0),k=40,flat=.5,off=0,punta=True,recto=False):
    P=np.array(pts,float) if recto else curva(pts,k)
    if recto: P=np.vstack([np.linspace(a,b,10,endpoint=False) for a,b in zip(P[:-1],P[1:])]+[P[-1:]])
    P=pega(o,P,d,off); n=len(P)
    rs=r*np.clip(np.sin(np.linspace(0,np.pi,n)),0,1)**.5+.0006 if punta is True else np.full(n,r) if not punta else np.interp(np.linspace(0,1,n),np.linspace(0,1,len(punta)),punta)*r+.0006
    return tubo(name,P,rs,m,flat,12,normal=d)
FUENTE=next((p for p in ('/usr/share/fonts/truetype/montserrat/Montserrat-Bold.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf') if os.path.exists(p)),None)
def texto(o,s,c,d,size,m,name='Texto',roll=0,fuente=None,off=None):
    """texto real proyectado sobre la superficie"""
    cu=bpy.data.curves.new(name,'FONT'); cu.body=s; cu.size=size; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.font=bpy.data.fonts.load(fuente or FUENTE,check_existing=True); cu.resolution_u=5
    ob=bpy.data.objects.new(name,cu); esc.objects.link(ob); bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(ob)
    b=bmesh.new(); b.from_mesh(me); bmesh.ops.triangulate(b,faces=b.faces); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5)
    for _ in range(3): bmesh.ops.subdivide_edges(b,edges=[e for e in b.edges if e.calc_length()>size*.09],cuts=1)
    bmesh.ops.triangulate(b,faces=b.faces); b.to_mesh(me); b.free(); A=base(d,roll=roll); P=np.array([v.co[:] for v in me.vertices]); q=pega(o,np.array(c)+P[:,:1]*A[0]+P[:,1:2]*A[1],A[2],size*.02 if off is None else off)
    for v,x in zip(me.vertices,q): v.co=x
    me.materials.clear(); me.materials.append(m); return link(bpy.data.objects.new(name,me))
def uvplano(o,f):
    """asigna UV con f(x,y,z)->(u,v)"""
    l=o.data.uv_layers.new(name='UV'); i=np.zeros(len(o.data.loops),np.int32); o.data.loops.foreach_get('vertex_index',i); V=np.array([v.co[:] for v in o.data.vertices]); l.data.foreach_set('uv',f(V)[i].ravel().astype(np.float32))
def logo(o,c,d,size,m,name='Logo_AIS',roll=0,sub=None):
    """logotipo AIS con la A sin travesano, proyectado sobre la superficie"""
    A=base(d,roll=roll); c=np.array(c,float); t=np.linspace(rad(60),rad(270),14); L=[]
    L.append([(-1.25,-.5),(-.78,.5),(-.31,-.5)]); L.append([(.02,-.5),(.02,.5)])
    a=[(.62+.27*math.cos(q)+.02,.24+.26*math.sin(q)) for q in np.linspace(rad(60),rad(270),12)]; b=[(.64+.27*math.cos(q),-.25+.25*math.sin(q)) for q in np.linspace(rad(90),rad(-140),12)]
    L.append([(1.0,.48)]+a[1:]+b); G=[]
    for i,l in enumerate(L):
        l=np.array(l)*size/2.3; l=l-[-.12*size/2.3,0]; l=np.vstack([np.linspace(p,q,8,endpoint=False) for p,q in zip(l[:-1],l[1:])]+[l[-1:]])
        P=pega(o,c+l[:,:1]*A[0]+l[:,1:]*A[1],A[2],.002); G.append(tubo(f'{name}_{i+1}',P,size*.034,m,.35,10,normal=A[2]))
    return G
def pelo(o,n,largo,dirf=None,r=.004,k=5,lisura=.35,ruido=.25,color=None,var=.15,donde=None,seed=1,name=None):
    """pelo como curvas; largo: numero o f(P); dirf: f(P,N)->direccion de peinado"""
    rg=np.random.default_rng(seed); me=o.data; me.calc_loop_triangles(); nt=len(me.loop_triangles); tr=np.zeros(nt*3,np.int32); me.loop_triangles.foreach_get('vertices',tr); tr=tr.reshape(-1,3)
    V=np.zeros(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',V); V=V.reshape(-1,3); Nn=np.zeros_like(V).ravel(); me.vertices.foreach_get('normal',Nn); Nn=Nn.reshape(-1,3)
    K=np.zeros(len(V)*4,np.float32); me.color_attributes['Col'].data.foreach_get('color',K); K=K.reshape(-1,4)
    ar=np.linalg.norm(np.cross(V[tr[:,1]]-V[tr[:,0]],V[tr[:,2]]-V[tr[:,0]]),axis=1); T=tr[rg.choice(nt,n,p=ar/ar.sum())]; q=rg.random((n,2)); fl=q.sum(1)>1; q[fl]=1-q[fl]; w=np.c_[1-q.sum(1),q][:,:,None]
    P=(V[T]*w).sum(1); N=(Nn[T]*w).sum(1); N/=np.linalg.norm(N,axis=1)[:,None]; c=(K[T]*w).sum(1)
    if donde is not None: g=donde(P); P,N,c=P[g],N[g],c[g]; n=len(P)
    L=(largo(P) if callable(largo) else np.full(n,largo))*(1-.35*rg.random(n)); D=dirf(P,N) if dirf else np.tile([0,0,-1.],(n,1)); D=D/(np.linalg.norm(D,axis=1)[:,None]+1e-9)
    D=D-N*np.minimum((D*N).sum(1),0)[:,None]; D=D+rg.normal(0,ruido,(n,3)); s=np.linspace(0,1,k)[None,:,None]
    X=P[:,None]+L[:,None,None]*(s*N[:,None]*(1-lisura)*(1-.6*s)+s*D[:,None]*(lisura+.45*s))-N[:,None]*.004
    h=bpy.data.hair_curves.new(name or o.name+'_pelo'); h.add_curves([k]*n); h.position_data.foreach_set('vector',X.reshape(-1).astype(np.float32))
    (h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT')).data.foreach_set('value',np.tile(r*np.linspace(1,.15,k),n).astype(np.float32))
    c[:,:3]=np.clip(c[:,:3]*(1+var*rg.normal(0,1,(n,1))),0,1); h.attributes.new('Col','FLOAT_COLOR','CURVE').data.foreach_set('color',c.ravel().astype(np.float32))
    h.materials.append(mat('Pelo',vcol=True,rough=.6,spec=.25)); ob=bpy.data.objects.new(h.name,h); link(ob); ob.matrix_basis=o.matrix_basis.copy(); return ob

def mano(name,c,ro,s,m,color,pose='abierta',lado=1,vox=.011,dedos=3):
    """mano de dibujos (3 dedos y pulgar por defecto): +Z dedos, -Y palma, pulgar hacia +X*lado"""
    with grupo(name,c,ro,s):
        it=[(E((0,0,.0),(.17,.115,.17)),0,color)]; L=lado
        g=1 if dedos==3 else .8
        for i,x in enumerate(np.linspace(-.12,.12,dedos)):
            x=x*-L; ab=pose=='abierta' or (pose=='senala' and i==0)
            if ab: it.append((C([(x,0,.08),(x*1.5,-.01,.22),(x*1.85,-.02,.33)],[.062*g,.058*g,.05*g]),.02,color))
            else: it.append((C([(x,-.01,.10),(x*1.05,-.12,.13),(x,-.15,.02)],[.066,.066,.06]),.015,color))
        if pose=='pulgar': it.append((C([(L*.10,-.04,.0),(L*.20,-.05,.05),(L*.34,-.03,.07)],[.075,.075,.065]),.03,color))
        elif pose=='abierta': it.append((C([(L*.10,-.02,-.04),(L*.22,-.05,.06),(L*.27,-.06,.15)],[.07,.06,.05]),.03,color))
        else: it.append((C([(L*.12,-.06,-.02),(L*.10,-.16,.02),(L*.0,-.19,.05)],[.065,.06,.052]),.015,color))
        return esculpe(name+'_malla',it,m,vox)
def lamina(name,pts,m,grosor=.012,n=80,loc=(0,0,0),abomb=.0):
    """superficie plana (plano XZ) a partir de un contorno, con abombado"""
    P=curva(list(pts)+[pts[0]],n)[:-1]; c=P.mean(0); R=[]
    for s in np.linspace(.02,1,14): q=c+(P-c)*s; q[:,1]+=-abomb*(1-s*s); R.append(q)
    o=fixn(add(name,*anillos(R,False),m)); 
    if grosor: k=o.modifiers.new('Grosor','SOLIDIFY'); k.thickness=grosor
    o.location=loc; return o

# ---------- escena, camara y guardado ----------
def _pts():
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); out=[]
    for o in col.objects:
        if o.type!='MESH': continue
        e=o.evaluated_get(dg)
        if not len(e.data.vertices): continue
        V=np.zeros(len(e.data.vertices)*3); e.data.vertices.foreach_get('co',V); V=V.reshape(-1,3); M=np.array(o.matrix_world); out.append((V@M[:3,:3].T+M[:3,3])[::max(1,len(V)//4000)])
    return np.vstack(out)
def termina(nombre,yaw=25,el=8,frente=0,sombra=1.,luz=1.):
    P=_pts(); lo,hi=P.min(0),P.max(0); s=(hi-lo).max()/3.2; mid=(lo+hi)/2; z0=min(0,lo[2]) if lo[2]<.3*s else 0
    root=bpy.data.objects.new(nombre.upper()+'_control',None); col.objects.link(root); root.empty_display_type='CIRCLE'; root.empty_display_size=.5*max(hi[0]-lo[0],hi[1]-lo[1]); root.rotation_euler=(rad(90),0,0); bpy.context.view_layer.update()
    inv=root.matrix_world.inverted()
    for o in col.objects:
        if o is not root and o.parent is None: o.parent=root; o.matrix_parent_inverse=inv
    if sombra:
        n=140; m=1.1*s; gx=np.linspace(lo[0]-m,hi[0]+m,n); gy=np.linspace(lo[1]-m,hi[1]+m,n); X,Y=np.meshgrid(gx,gy); A=np.zeros((n,n))
        for h,sg,k in ((.12,.09,.5),(.9,.32,.42)):
            Q=P[P[:,2]-z0<h*s]
            if not len(Q): continue
            H,_,_=np.histogram2d(Q[:,1],Q[:,0],bins=n,range=((gy[0],gy[-1]),(gx[0],gx[-1]))); H=(H>0)*1.
            for a,g in ((0,gy),(1,gx)):
                w=np.exp(-.5*((g-g.mean())/(sg*s))**2); w/=w.sum(); H=np.apply_along_axis(lambda v:np.convolve(v,w,'same'),a,H)
            A=1-(1-A)*(1-k*np.clip(H/max(H.max(),1e-6),0,1))
        e=np.minimum.reduce([X-gx[0],gx[-1]-X,Y-gy[0],gy[-1]-Y])/(.5*s); A=A*sm(0,1,e)*sombra
        ms=bpy.data.materials.new('Sombra_suave'); ms.use_nodes=True; nt=ms.node_tree; nt.nodes.clear(); N=nt.nodes.new
        o_,mi,tr,em,at=N('ShaderNodeOutputMaterial'),N('ShaderNodeMixShader'),N('ShaderNodeBsdfTransparent'),N('ShaderNodeEmission'),N('ShaderNodeAttribute')
        at.attribute_name='sombra'; em.inputs[0].default_value=(*lin('5A5668'),1); nt.links.new(at.outputs['Fac'],mi.inputs[0]); nt.links.new(tr.outputs[0],mi.inputs[1]); nt.links.new(em.outputs[0],mi.inputs[2]); nt.links.new(mi.outputs[0],o_.inputs[0])
        q=np.arange(n*n).reshape(n,n); fl=add('Sombra_contacto',np.c_[X.ravel(),Y.ravel(),0*X.ravel()+z0-.002],np.stack([q[:-1,:-1],q[:-1,1:],q[1:,1:],q[1:,:-1]],-1).reshape(-1,4),ms,c=esc)
        fl.data.attributes.new('sombra','FLOAT','POINT').data.foreach_set('value',A.ravel().astype(np.float32))
        for k in ('diffuse','glossy','transmission','shadow'): setattr(fl,'visible_'+k,False)
    f=rad(frente); Rz=np.array([[math.cos(f),-math.sin(f),0],[math.sin(f),math.cos(f),0],[0,0,1]])
    def area(n,p,size,e,c):
        d=bpy.data.lights.new(n,'AREA'); d.size=size*s; d.energy=e*s*s*luz; d.color=c; o=bpy.data.objects.new(n,d); esc.objects.link(o); L=mid+Rz@np.array(p)*s; o.location=L; o.rotation_euler=(Vector(mid)-Vector(L)).to_track_quat('-Z','Y').to_euler()
    area('Principal',(-3,-6,3.6),3.2,350,(.95,.985,1)); area('Relleno',(5,-4.5,2.5),5,100,(.95,.97,1)); area('Contra',(2.5,4.5,5),4,110,(.95,.98,1))
    w=bpy.data.worlds.new('Mundo'); sc.world=w; w.use_nodes=True; bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=(.96,.99,1,1); bg.inputs[1].default_value=.5
    cd=bpy.data.cameras.new('Camara'); cam=bpy.data.objects.new('Camara',cd); esc.objects.link(cam); sc.camera=cam; cd.lens=85
    def view(y,e):
        y,e=rad(y+frente),rad(e); d=np.array([math.sin(y)*math.cos(e),-math.cos(y)*math.cos(e),math.sin(e)]); q=Vector(d).to_track_quat('Z','Y'); M=np.array(q.to_matrix()); L=P@M; c=(L.min(0)+L.max(0))/2
        k=math.tan(cd.angle/2)*.84
        for _ in range(4):
            D=(L[:,2]-c[2]+np.abs(L[:,:2]-c[:2]).max(1)/k).max(); X=(L[:,:2]-c[:2])/(D-(L[:,2]-c[2]))[:,None]; c[:2]+=(X.min(0)+X.max(0))/2*D
        cam.location=M@c+d*D; cam.rotation_euler=q.to_euler()
    VV=dict(hero=(yaw,el),frente=(0,4),lateral=(90,4),trasera=(200,10))
    sc.render.engine='CYCLES'; sc.cycles.samples=SPP; sc.cycles.use_denoising=True; sc.cycles.device='CPU'; sc.cycles.transparent_max_bounces=16
    sc.render.resolution_x=sc.render.resolution_y=RES; sc.render.film_transparent=True; sc.view_settings.view_transform='Standard'; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    D=os.environ.get('MASCOTS_OUT') or HERE+'/out'; os.makedirs(D,exist_ok=True)
    for v in VIEWS: q=1 if v=='hero' else .7; sc.render.resolution_x=sc.render.resolution_y=int(RES*q); sc.cycles.samples=int(SPP*q)+1; view(*VV[v]); sc.render.filepath=f'{D}/{nombre}-base-{v}.png'; bpy.ops.render.render(write_still=True)
    view(*VV['hero']); sc.render.filepath=f'//{nombre}_hero.png'; sc.render.resolution_x=sc.render.resolution_y=1600; sc.cycles.samples=96; bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=f'{D}/{nombre}-base.blend'); print('HECHO',nombre,'caras',sum(len(o.data.polygons) for o in col.objects if o.type=='MESH'),'dim',np.round(hi-lo,2))
