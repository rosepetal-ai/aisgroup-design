# Construye a Cubit desde cero. Uso: python cubit.py -- [res] [muestras] [vistas,separadas,por,comas]
# Frente = -Y, arriba = +Z. El cuerpo mide 2 x 2 x 1.7 unidades.
import bpy, sys, os, math
import numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.environ.get('MASCOTS_OUT') or os.path.join(HERE,'out'); os.makedirs(OUT,exist_ok=True)
a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
RES=int(a[0]) if a else 700; SPP=int(a[1]) if len(a)>1 else 48
VIEWS=a[2].split(',') if len(a)>2 else ['hero']
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
col=bpy.data.collections.new('Cubit'); sc.collection.children.link(col)
esc=bpy.data.collections.new('Escenario'); sc.collection.children.link(esc)

def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)

def mat(name,hexc,rough=.6,bump=0,scale=60,mott=0,sheen=0,coat=0,sss=0,emit=0,vcol=False,spec=.5,luz=0,cluz=None,vemi=.55,surco=None,dist=.16):
    m=bpy.data.materials.new(name); m.use_nodes=True
    nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=lin(hexc); m.diffuse_color=lin(hexc)
    b.inputs['Roughness'].default_value=rough
    b.inputs['Sheen Weight'].default_value=sheen; b.inputs['Coat Weight'].default_value=coat
    b.inputs['Coat Roughness'].default_value=.08
    if sss:
        b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Scale'].default_value=.08
        b.inputs['Subsurface Radius'].default_value=(1,.5,.3)
    b.inputs['Specular IOR Level'].default_value=spec
    if luz:   # relleno propio: imita el rebote del suelo claro de la referencia sin tocar las luces
        b.inputs['Emission Color'].default_value=lin(cluz or hexc); b.inputs['Emission Strength'].default_value=luz
    if emit:
        b.inputs['Emission Color'].default_value=lin(hexc); b.inputs['Emission Strength'].default_value=emit
    if bump or mott:
        tc=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=4
        nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        if bump:
            bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.01
            nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
        if mott:
            r=nt.nodes.new('ShaderNodeValToRGB'); c=lin(hexc)
            r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.7
            r.color_ramp.elements[0].color=tuple(x*(1-mott) for x in c[:3])+(1,)
            r.color_ramp.elements[1].color=tuple(min(1,x*(1+mott)) for x in c[:3])+(1,)
            nt.links.new(n.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Base Color'])
    if surco:   # oscurece las uniones y surcos con un tono propio, como el sombreado de la referencia
        ao=nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value=dist; ao.samples=8
        g=nt.nodes.new('ShaderNodeValToRGB'); g.color_ramp.elements[0].position=.30; g.color_ramp.elements[1].position=.92
        g.color_ramp.elements[0].color=lin(surco); g.color_ramp.elements[1].color=(1,1,1,1)
        mu=nt.nodes.new('ShaderNodeMix'); mu.data_type='RGBA'; mu.blend_type='MULTIPLY'; mu.inputs[0].default_value=1
        ca,cb,cr=[k for k in list(mu.inputs)+list(mu.outputs) if k.type=='RGBA']
        old=b.inputs['Base Color']
        if old.is_linked: nt.links.new(old.links[0].from_socket,ca)
        else: ca.default_value=old.default_value
        nt.links.new(ao.outputs['AO'],g.inputs[0]); nt.links.new(g.outputs[0],cb); nt.links.new(cr,old)
    if vcol:
        v=nt.nodes.new('ShaderNodeVertexColor'); v.layer_name='Col'
        nt.links.new(v.outputs[0],b.inputs['Base Color']); nt.links.new(v.outputs[0],b.inputs['Emission Color'])
        b.inputs['Emission Strength'].default_value=vemi
        b.inputs['Specular IOR Level'].default_value=.04
    return m
M=dict(
 crema=mat('Crema cuerpo','F5DDC5',.72,.30,120,.035,.05,sss=.05,spec=.2,luz=.015,cluz='FFB070',surco='D9A477'),
 ala=mat('Crema alas','F6DEC5',.8,.36,120,.04,.05,sss=.05,spec=.2,luz=.04,cluz='FFBE84',surco='BC7F4E',dist=.11),
 marino=mat('Azul marino','27396F',.50,.06,120,spec=.32,luz=.05),
 aro=mat('Azul aro','212E60',.42,.04,120,spec=.5,luz=.02),
 rojo=mat('Rojo cresta','E4322D',.9,.75,150,.17,.15,spec=.15,luz=.05,surco='B04A48'),
 naranja=mat('Naranja','FF8A12',.5,.05,90,.02,sss=.1,spec=.3,luz=.12,surco='E0A070'),
 ceja=mat('Ceja','4A231C',.6),
 boca=mat('Boca','8A1C10',.6), lengua=mat('Lengua','E95443',.5,sss=.1),
 esclera=mat('Esclera','FFE9D2',.5,vcol=True,vemi=.08),
 azul=mat('Luz azul','1B72CC',.3,emit=.22),
 lente=mat('Lente','120A0A',.35,vcol=True),
 brillo=mat('Brillo','E6D8D5',.5,emit=.10), punto=mat('Punto luz','FFD565',.5,emit=.35))

def add(name,verts,faces,m,loc=(0,0,0),smooth=True,c=col):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(map(float,v)) for v in verts],[],faces); me.update()
    o=bpy.data.objects.new(name,me); c.objects.link(o); o.location=loc; me.materials.append(M[m] if isinstance(m,str) else m)
    if smooth: me.shade_smooth()
    return o
def bake(o):
    dg=bpy.context.evaluated_depsgraph_get(); dg.update()
    me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); old=o.data; n=old.name
    o.modifiers.clear(); o.data=me; bpy.data.meshes.remove(old); me.name=n; me.shade_smooth()
def rings(R,closed_ends=True):
    """une anillos con el mismo numero de puntos"""
    n=len(R[0]); V=[p for r in R for p in r]; F=[]
    for i in range(len(R)-1):
        for j in range(n):
            k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    if closed_ends: F.append(tuple(range(n))[::-1]); F.append(tuple((len(R)-1)*n+j for j in range(n)))
    return V,F
def fixn(o):
    import bmesh; b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(o.data); b.free()

# ---------- cuerpo ----------
def outline(half,n=5.2,N=160):
    t=np.linspace(0,2*np.pi,8001); c,s=np.cos(t),np.sin(t)
    x=np.sign(c)*abs(c)**(2/n); z=np.sign(s)*abs(s)**(2/n)
    L=np.r_[0,np.cumsum(np.hypot(np.diff(x),np.diff(z)))]; q=np.linspace(0,L[-1],N,endpoint=False)
    return np.c_[np.interp(q,L,x),np.interp(q,L,z)]*half
def body(name,st,m,dome0=0,dome1=0):
    R=[]
    def ring(h,y): p=outline(h); return [(u,y,w) for u,w in p]
    h0,y0=st[0]; h1,y1=st[-1]
    for s in (.02,.15,.3,.45,.6,.75,.88,.96): R.append(ring(h0*s,y0-dome0*(1-s*s)))
    for h,y in st: R.append(ring(h,y))
    for s in (.96,.88,.75,.6,.45,.3,.15,.02): R.append(ring(h1*s,y1+dome1*(1-s*s)))
    o=add(name,*rings(R),m); fixn(o); return o
front=[(1-.24*(1-math.sin(t)),-.62+.22*(1-math.cos(t))) for t in np.linspace(0,math.pi/2,14)]
front+= [(1.0,-.3),(1.0,-.24)]+[(1-.03*(1-math.cos(t)),-.24+.03*math.sin(t)) for t in np.linspace(.3,math.pi/2,5)]
cuerpo=body('Cuerpo_frontal',front,'crema',.035,0)
back=[(.94,-.24),(.965,-.235),(.978,-.222),(.982,-.205),(.984,-.125),(.980,-.113),(.962,-.107),(.962,-.095),(.980,-.089),(.985,-.077),(.987,.2),(.985,.80)]
back+=[(.983-.32*(1-math.cos(t)),.85+.40*math.sin(t)) for t in np.linspace(.08,math.pi/2,14)]
body('Carcasa_trasera',back,'marino',0,.02)
bpy.context.view_layer.update()
bvh=BVHTree.FromObject(cuerpo,bpy.context.evaluated_depsgraph_get())
def face_y(x,z): return bvh.ray_cast(Vector((x,-3,z)),Vector((0,1,0)))[0].y

# ---------- ojo ----------
EZ=.07; EY=-.65
def lathe(name,prof,m,N=128,sub=1):
    R=[[(r*math.cos(t),-o,r*math.sin(t)) for t in np.linspace(0,2*np.pi,N,endpoint=False)] for r,o in prof]
    o=add(name,*rings(R,False),m,(0,EY,EZ)); fixn(o)
    if sub: s=o.modifiers.new('Subdiv','SUBSURF'); s.levels=s.render_levels=2
    return o
aro=lathe('Aro_objetivo',[(.60,-.08),(.638,-.04),(.643,.0),(.642,.035),(.636,.055),(.622,.068),(.560,.098),(.548,.102),(.540,.101),(.532,.095),(.490,.030),(.482,.012),(.474,-.04)],'aro')
esc_o=lathe('Esclera',[(.50,.0),(.478,.020),(.455,.026),(.435,.018),(.40,-.02)],'esclera')
bake(esc_o); EV=np.array([v.co for v in esc_o.data.vertices]); an=np.degrees(np.arctan2(EV[:,2],EV[:,0]))
k=np.clip((an-8)/22,0,1)*np.clip((172-an)/22,0,1); k=(k*k*(3-2*k))[:,None]   # azul arriba, funde a crema a los lados
er=np.hypot(EV[:,0],EV[:,2]); q=np.clip((er-.450)/.010,0,1)[:,None]
EC=np.array(lin('FFE6CC')[:3])*(1-k)+(np.array(lin('1C74CE')[:3])*q+np.array(lin('10142A')[:3])*(1-q))*k
esc_o.data.color_attributes.new('Col','FLOAT_COLOR','POINT').data.foreach_set('color',np.c_[EC,np.ones(len(EC))].ravel())
RL=.437; 
def dome(r): return .02+.075*(1-(r/RL)**2)
rs=np.linspace(.0003,RL,60); L=lathe('Lente',[(r,dome(r)) for r in rs],'lente',160,0)
L.data.polygons.foreach_set('use_smooth',[True]*len(L.data.polygons))
V=np.array([v.co for v in L.data.vertices]); r=np.hypot(V[:,0],V[:,2])/RL; ang=(V[:,0]*-.62+V[:,2]*-.78)/np.maximum(r*RL,1e-6)
sm=lambda e0,e1,x:(lambda t:t*t*(3-2*t))(np.clip((x-e0)/(e1-e0),0,1))
base=np.array(lin('0D0707')[:3]); iris=np.array(lin('2B1917')[:3]); amb=np.array(lin('E08A4C')[:3]); edge=np.array(lin('140C12')[:3])
C=base+(iris-base)*sm(.60,.635,r)[:,None]
g=(sm(.45,1.05,ang)*(.18*sm(.3,.6,r)+.82*sm(.6,.86,r)))[:,None]; C=C+(amb-C)*g*.50
C=C+(edge-C)*sm(.89,.93,r)[:,None]*.85
ca=L.data.color_attributes.new('Col','FLOAT_COLOR','POINT'); ca.data.foreach_set('color',np.c_[C,np.ones(len(C))].ravel())
def sticker(name,cx,cz,rx,rz,rot,m):
    R=[]
    for s,h in ((.02,.012),(.4,.011),(.75,.008),(.93,.004),(1,-.004)):
        ring=[]
        for t in np.linspace(0,2*np.pi,48,endpoint=False):
            u,w=rx*s*math.cos(t),rz*s*math.sin(t); x=cx+u*math.cos(rot)-w*math.sin(rot); z=cz+u*math.sin(rot)+w*math.cos(rot)
            ring.append((x,-(dome(math.hypot(x,z))+h),z))
        R.append(ring)
    o=add(name,*rings(R),m,(0,EY,EZ)); fixn(o)
sticker('Brillo_grande',.232,.172,.100,.140,math.radians(38),'brillo'); sticker('Brillo_pequeno',.262,-.028,.034,.034,0,'punto')

def tube(name,P,rad,m,flat=1,N=20,loc=(0,0,0)):
    """tubo de radio variable; flat aplasta en Y"""
    P=np.array(P,float); T=np.gradient(P,axis=0); R=[]
    for p,t,q in zip(P,T,rad):
        t=t/np.linalg.norm(t); y=np.array([0,1.,0]); y=y-t*(y@t); y/=np.linalg.norm(y); b=np.cross(t,y)
        R.append([p+q*(math.cos(k)*b+flat*math.sin(k)*y) for k in np.linspace(0,2*np.pi,N,endpoint=False)])
    o=add(name,*rings(R),m,loc); fixn(o); return o
def bez(pts,k=48):
    """catmull-rom por los puntos dados"""
    p=np.array([2*np.array(pts[0])-pts[1]]+[np.array(q,float) for q in pts]+[2*np.array(pts[-1])-pts[-2]]); out=[]
    n=len(pts)-1
    for s in np.linspace(0,n-1e-6,k):
        i=int(s); t=s-i; a0,b0,c0,d0=p[i:i+4]
        out.append(.5*(2*b0+(c0-a0)*t+(2*a0-5*b0+4*c0-d0)*t*t+(3*b0-a0-3*c0+d0)*t**3))
    return np.array(out)
t=np.linspace(math.radians(158),math.radians(22),50)
tube('Arco_azul',np.c_[.466*np.cos(t),np.full(50,-.030),.466*np.sin(t)],.0045*np.sin(np.linspace(0,np.pi,50))**.4+.0005,'azul',loc=(0,EY,EZ))

# ---------- ceja ----------
b=bez([(-.125,.765),(-.02,.838),(.10,.856),(.215,.815),(.305,.722)],50)
u=np.linspace(0,1,50); rad=np.interp(u,[0,.1,.35,.7,.9,.97,1],[.003,.010,.025,.036,.032,.020,.005])
tube('Ceja',[(x,face_y(x,z)-.004,z) for x,z in b],rad,'ceja',.55)

# ---------- formas blandas: elipsoides fundidos ----------
def blob(name,E,m,vox=.013,it=10,loc=(0,0,0),dec=True):
    V=[];F=[]
    for (c,s,rot) in E:
        Rm=np.array(Euler([math.radians(q) for q in rot]).to_matrix()); base=len(V); n,k=40,20
        for i in range(k+1):
            ph=math.pi*(i+.001)/(k+.002)
            for j in range(n):
                th=2*math.pi*j/n; V.append(Rm@(np.array([math.sin(ph)*math.cos(th),math.sin(ph)*math.sin(th),math.cos(ph)])*s)+c)
        for i in range(k):
            for j in range(n): F.append((base+i*n+j,base+(i+1)*n+j,base+(i+1)*n+(j+1)%n,base+i*n+(j+1)%n))
        F.append(tuple(base+j for j in range(n))); F.append(tuple(base+k*n+j for j in range(n))[::-1])
    o=add(name,V,F,m,loc)
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox
    s=o.modifiers.new('s','SMOOTH'); s.factor=.5; s.iterations=it
    bake(o); return o
# cresta
blob('Cresta',[((-.44,.0,.20),(.275,.26,.32),(0,-10,0)),((.12,.03,.43),(.400,.30,.455),(0,12,0)),
               ((.49,-.12,.19),(.235,.27,.38),(0,48,0)),((.06,.03,.10),(.45,.29,.36),(0,0,0)),((0,0,.0),(.55,.20,.10),(0,0,0))],'rojo',.012,6,(0,-.12,.98))
# pico
PZ=-.375
beak=blob('Pico_superior',[((0,0,0),(.262,.18,.088),(0,0,0)),((0,-.02,.034),(.205,.18,.108),(0,0,0)),
    ((-.205,.0,-.004),(.066,.11,.062),(0,0,0)),((.205,.0,-.004),(.066,.11,.062),(0,0,0))],'naranja',.008,24,(0,-.765,PZ))
for v in beak.data.vertices:
    x,y,z=v.co; v.co.z=z*(1-.10*(abs(x)/.26)**2)+0.12*x*x+.035-(.05*max(0,-y-.05)); v.co.y=.7*y+.9*x*x
def by(x): return -.045+1.3*x*x       # curvatura hacia atras en las comisuras
b=bez([(-.218,.015),(-.185,-.075),(-.105,-.195),(0,-.243),(.105,-.195),(.185,-.075),(.218,.015)],60)
rad=np.interp(np.linspace(0,1,60),[0,.15,.5,.85,1],[.024,.036,.043,.036,.024])
tube('Pico_inferior',[(x,by(x)-.03*max(0,-z)/.25,z) for x,z in b],rad,'naranja',1.25,24,(0,-.765,PZ))
R=[]
for s in (1,.85,.65,.4,.1):
    R.append([(x*s,by(x*s)+.012+.05*(1-s*s),(z+.09)*s-.09) for x,z in list(b)+[(q,.03) for q in np.linspace(.20,-.20,12)]])
o=add('Boca',*rings(R),'boca',(0,-.765,PZ))
tongue=blob('Lengua',[((-.040,0,0),(.066,.05,.072),(0,-18,0)),((.040,0,0),(.066,.05,.072),(0,18,0)),((0,0,-.045),(.066,.045,.05),(0,0,0))],'lengua',.006,6,(0,-.75,PZ-.155))

# ---------- alas (raiz en el hombro, plumas hacia -Z) ----------
def wing(name,plumas,cuerpo):   # pluma: inclinacion en grados, largo, medio ancho; todas nacen en el hombro
    E=[cuerpo]
    for f,L,an in plumas:
        q=math.radians(f); E.append(((math.sin(q)*L*.5,0,-math.cos(q)*L*.5),(an,.112,L*.5),(0,-f,0)))
    return blob(name,E,'ala',.009,4)
wr=wing('Ala_izquierda',[(-3,.80,.185),(16,.81,.155),(35,.72,.140)],((.10,0,-.31),(.235,.119,.27),(0,-14,0))); wr.location=(1.05,-.40,.18); wr.rotation_euler=(math.radians(0),math.radians(-6),math.radians(40))
wl=wing('Ala_derecha',[(3,.90,.200),(38,.80,.165),(68,.66,.150)],((.19,0,-.24),(.25,.120,.29),(0,-36,0))); wl.location=(-.92,-.16,-.30); wl.scale=(1.1,1.1,1.1); wl.rotation_euler=(0,math.radians(140),math.radians(8))

# ---------- patas ----------
def foot(name,x,yaw,dx):
    o=blob(name,[((0,.05,.33),(.150,.150,.30),(0,0,0)),((0,.03,.14),(.200,.180,.130),(0,0,0)),
      ((-.155,-.085,.095),(.122,.170,.112),(0,0,-24)),((0,-.140,.097),(.122,.175,.114),(0,0,0)),((.155,-.085,.095),(.122,.170,.112),(0,0,24))],'naranja',.009,9,(x,-.05,-1.345))
    for v in o.data.vertices:                 # planta apoyada; las patas se separan sin mover el origen
        v.co.x+=dx
        if v.co.z<.03: v.co.z=.03*math.exp((v.co.z-.03)/.03)
    o.rotation_euler.z=math.radians(yaw)
foot('Pata_derecha',-.47,-6,-.09); foot('Pata_izquierda',.47,10,.05)

# origenes del pico como en la primera version (la animacion los usa); la malla no se mueve
for n,p in (('Pico_superior',(0,-.775,-.36)),('Pico_inferior',(0,-.775,-.36)),('Boca',(0,-.775,-.36)),('Lengua',(0,-.78,-.525))):
    o=col.objects[n]; d=o.location-Vector(p); o.data.transform(Matrix.Translation(d)); o.location=p

# ---------- control general ----------
root=bpy.data.objects.new('CUBIT_control',None); col.objects.link(root); root.empty_display_type='CIRCLE'; root.empty_display_size=1.4; root.location=(0,0,-1.345); root.rotation_euler=(math.radians(90),0,0)
bpy.context.view_layer.update()
for o in col.objects:
    if o is not root: o.parent=root; o.matrix_parent_inverse=root.matrix_world.inverted()

# ---------- escenario ----------
# sombra de contacto suave y calida (solo la ve la camara; borrar si se pone un suelo real)
ms=bpy.data.materials.new('Sombra_suave'); ms.use_nodes=True; nt=ms.node_tree; nt.nodes.clear()
o_=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); em=nt.nodes.new('ShaderNodeEmission'); at=nt.nodes.new('ShaderNodeAttribute')
at.attribute_name='sombra'; em.inputs[0].default_value=lin('8A5548')
nt.links.new(at.outputs['Fac'],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(em.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o_.inputs[0])
n=161; X,Y=np.meshgrid(np.linspace(-2.6,2.6,n),np.linspace(-2,2.6,n)); q=np.arange(n*n).reshape(n,n)
fl=add('Sombra_contacto',np.c_[X.ravel(),Y.ravel(),0*X.ravel()],np.stack([q[:-1,:-1],q[:-1,1:],q[1:,1:],q[1:,:-1]],-1).reshape(-1,4).tolist(),ms,(0,0,-1.347),c=esc)
G=lambda cx,cy,sx,sy,k:k*np.exp(-(((X-cx)/sx)**2+((Y-cy)/sy)**2))
A=1-(1-G(0,.1,1.25,.75,.45))*(1-G(-.56,-.2,.32,.24,.95))*(1-G(.52,-.2,.32,.24,.95)); A=1-(1-A)*(1-G(-.56,-.21,.24,.12,.6))*(1-G(.52,-.21,.24,.12,.6)); A=np.clip(A-.012,0,1)
fl.data.attributes.new('sombra','FLOAT','POINT').data.foreach_set('value',A.ravel())
for k in ('diffuse','glossy','transmission','shadow'): setattr(fl,'visible_'+k,False)
# suelo claro invisible a camara: da rebote por debajo y oscurece el contacto de las patas
msu=mat('Suelo_rebote','F2E9E4',.9); su=add('Suelo_rebote',[(-6,-6,0),(6,-6,0),(6,6,0),(-6,6,0)],[(0,1,2,3)],msu,(0,0,-1.352),c=esc); su.visible_camera=False
def light(n,loc,size,p,colr,tgt=(0,0,0)):
    d=bpy.data.lights.new(n,'AREA'); d.size=size; d.energy=p; d.color=colr; o=bpy.data.objects.new(n,d); esc.objects.link(o)
    o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
light('Principal',(-3.0,-6,3.6),3.2,350,(1,.95,.89)); light('Relleno',(5,-4.5,2.5),5,95,(1,.96,.93)); light('Contra',(2.5,4.5,5),4,70,(1,.97,.95))
w=bpy.data.worlds.new('Mundo'); sc.world=w; w.use_nodes=True
bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=(1,.98,.96,1); bg.inputs[1].default_value=.5
cd=bpy.data.cameras.new('Camara'); cam=bpy.data.objects.new('Camara',cd); esc.objects.link(cam); sc.camera=cam; cd.lens=85
def view(yaw,el,dist=9.9,tgt=(.0,0,.02)):
    y,e=math.radians(yaw),math.radians(el); t=Vector(tgt)
    cam.location=t+Vector((math.sin(y)*math.cos(e),-math.cos(y)*math.cos(e),math.sin(e)))*dist
    cam.rotation_euler=(t-cam.location).to_track_quat('-Z','Y').to_euler()
VV=dict(hero=(24,6),frente=(0,4),lateral=(90,4),trasera=(200,10),tres4izq=(-38,8))
sc.render.engine='CYCLES'; sc.cycles.samples=SPP; sc.cycles.use_denoising=True; sc.cycles.device='CPU'
sc.render.resolution_x=sc.render.resolution_y=RES; sc.render.film_transparent=True
sc.view_settings.view_transform='Standard'; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
for v in VIEWS:
    view(*VV[v]); sc.render.filepath=f'{OUT}/cubit-base-{v}.png'; bpy.ops.render.render(write_still=True)
view(*VV['hero']); sc.render.filepath='//cubit-base-hero.png'
sc.render.resolution_x=sc.render.resolution_y=1600; sc.cycles.samples=96
bpy.ops.wm.save_as_mainfile(filepath=OUT+'/cubit-base.blend')
print('CARAS',sum(len(o.data.polygons) for o in col.objects if o.type=='MESH'))
