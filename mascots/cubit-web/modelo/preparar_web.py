# Convierte Cubit en un modelo ligero para web: piezas moviles con su pivote, color y sombreado por vertice.
# Uso: python preparar_web.py <cubit-base.blend> <carpeta de salida>   -> cubit_web.blend + cubit_web_sin_comprimir.glb
# COLOR: rgb = color lineal * oclusion; alfa = brillo (0 mate, 1 pulido).
import bpy, bmesh, math, os
import numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import sys
if len(sys.argv)==3 and sys.argv[1].endswith('.blend'): bpy.ops.wm.open_mainfile(filepath=sys.argv[1]); H=os.path.abspath(sys.argv[2])
else: H=os.path.dirname(os.path.abspath(__file__))
D=bpy.data; C=bpy.context
lin=lambda h:np.array([(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in (int(h[i:i+2],16)/255 for i in (0,2,4))])
EYE=Vector((0,-.65,.07)); PICO=Vector((0,-.775,-.36))
# pieza: (pivote, padre, {objeto:(triangulos, color, brillo)})
P={
 'Cuerpo':((0,0,-1),None,{'Cuerpo_frontal':(2400,'FBE1C8',.18),'Carcasa_trasera':(2600,'27396F',.45),'Aro_objetivo':(3000,'212E60',.8),'Esclera':(500,'FFE6CE',.2),'Arco_azul':(260,'1E86E6',.3),'Pico_superior':(800,'FF8A12',.4)}),
 'Cresta':((0,-.12,.95),'Cuerpo',{'Cresta':(2200,'E4322D',.0)}),
 'Ala_izquierda':((1.05,-.40,.18),'Cuerpo',{'Ala_izquierda':(1200,'F8E0C4',.05)}),
 'Ala_derecha':((-1.05,-.40,.18),'Cuerpo',{'Ala_derecha':(1200,'F8E0C4',.05)}),
 'Ceja':((0,-.6,.8),'Cuerpo',{'Ceja':(260,'4A231C',.1)}),
 'Ojo':(EYE,'Cuerpo',{'Lente':(0,None,.9)}),
 'Brillos':(EYE,'Ojo',{'Brillo_grande':(120,'FFFFFF',0),'Brillo_pequeno':(60,'FFC850',0)}),
 'Mandibula':(PICO+Vector((0,.02,.04)),'Cuerpo',{'Pico_inferior':(700,'FF8A12',.4),'Boca':(200,'7A1710',0),'Lengua':(260,'E95443',.5)}),
 'Pata_izquierda':((.47,-.05,-.92),None,{'Pata_izquierda':(1100,'FF8A12',.35)}),
 'Pata_derecha':((-.47,-.05,-.92),None,{'Pata_derecha':(1100,'FF8A12',.35)}),
}
dg=C.evaluated_depsgraph_get()
def world_mesh(o):
    me=D.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); return me
hi={o:world_mesh(D.objects[o]) for p in P.values() for o in p[2]}
# el ala derecha original esta modelada saludando; para poder bajarla y subirla se usa la izquierda reflejada
q=hi['Ala_izquierda'].copy(); q.transform(Matrix.Scale(-1,4,(1,0,0))); q.flip_normals(); hi['Ala_derecha']=q
def bvh(names):
    V=[];F=[]
    for n in names:
        b=len(V); V+=[v.co.copy() for v in hi[n].vertices]; F+=[tuple(b+i for i in p.vertices) for p in hi[n].polygons]
    return BVHTree.FromPolygons(V,F)
fijos=[o for k,p in P.items() if not k.startswith(('Ala','Pata')) for o in p[2]]
rng=np.random.default_rng(3); u=rng.random((96,2)); r=np.sqrt(u[:,0]); th=2*np.pi*u[:,1]; HEM=np.c_[r*np.cos(th),r*np.sin(th),np.sqrt(1-u[:,0])]
def ao(me,tree,dist=.9):
    out=np.zeros(len(me.vertices))
    for i,v in enumerate(me.vertices):
        n=v.normal; t=n.orthogonal().normalized(); b=n.cross(t); o=v.co+n*.035; s=0
        for h in HEM:
            d=t*h[0]+b*h[1]+n*h[2]; q=tree.ray_cast(o,d,dist)
            s+=1 if q[0] is None else min(1,q[3]/dist)**.7
        out[i]=s/len(HEM)
    # promedia con los vecinos para quitar motas
    A=[[] for _ in out]
    for e in me.edges: a,b=e.vertices; A[a].append(b); A[b].append(a)
    for _ in range(2): out=np.array([.5*out[i]+.5*np.mean(out[q]) if q else out[i] for i,q in enumerate(A)])
    return out
def lente():
    # rejilla polar regular para conservar el dibujo del iris
    RL=.425; rs=np.r_[.001,.2,.4,.54,.58,.62,.67,.74,.81,.88,.93,.965,1]*RL; N=40; V=[];F=[]
    for q in rs:
        for j in range(N):
            a=2*math.pi*j/N; V.append((q*math.cos(a),-(.02+.10*(1-(q/RL)**2)),q*math.sin(a)))
    for i in range(len(rs)-1):
        for j in range(N): k=(j+1)%N; F.append((i*N+j,i*N+k,(i+1)*N+k,(i+1)*N+j))
    me=D.meshes.new('l'); me.from_pydata(V,[],F); me.transform(Matrix.Translation(EYE)); me.update()
    if me.polygons[len(F)//2].normal.y>0: me.flip_normals()
    v=np.array(V); r=np.hypot(v[:,0],v[:,2])/RL; ang=(v[:,0]*-.62+v[:,2]*-.78)/np.maximum(r*RL,1e-6)
    sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
    base,iris,amb,edge=map(lin,('0D0707','2B1917','E08A4C','140C12'))
    c=base+(iris-base)*sm(.55,.66,r)[:,None]; c=c+(amb-c)*(sm(.15,1,ang)*sm(.45,.93,r))[:,None]*.75; c=c+(edge-c)*sm(.93,1,r)[:,None]*.8
    return me,c
out=D.collections.new('Web'); C.scene.collection.children.link(out); nodes={}
def build(name,piv,parent,parts):
    piv=Vector(piv); e=D.objects.new(name,None); out.objects.link(e); nodes[name]=(e,piv)
    pp=nodes[parent][1] if parent else Vector((0,0,-1.345)); e.location=piv-pp; e.parent=nodes[parent][0] if parent else nodes['Cubit'][0]
    if not parts: return e
    bm=bmesh.new(); L=bm.verts.layers.float_color.new('Color')
    for me,col,gl in parts:
        n0=len(bm.verts); bm.from_mesh(me); bm.verts.ensure_lookup_table()
        for i in range(len(me.vertices)): bm.verts[n0+i][L]=(*col[i],gl)
    m=D.meshes.new('m_'+name); bm.to_mesh(m); m.transform(Matrix.Translation(-piv)); m.shade_smooth()
    m.color_attributes.active_color=m.color_attributes['Color']; m.color_attributes.render_color_index=0
    o=D.objects.new('m_'+name,m); out.objects.link(o); o.parent=e; m.calc_loop_triangles(); print('PIEZA',name,len(m.vertices),len(m.loop_triangles)); return e
e=D.objects.new('Cubit',None); out.objects.link(e); nodes['Cubit']=(e,Vector((0,0,-1.345)))
for k,(piv,par,objs) in P.items():
    tree=bvh(list(objs) if k.startswith(('Ala','Pata')) else fijos); parts=[]
    for n,(tris,hx,gl) in objs.items():
        if n=='Lente': me,c=lente()
        else:
            t=D.objects.new('t',hi[n]); C.scene.collection.objects.link(t); hi[n].calc_loop_triangles()
            d=t.modifiers.new('d','DECIMATE'); d.ratio=min(1,tris/len(hi[n].loop_triangles)); C.view_layer.update()
            me=D.meshes.new_from_object(t.evaluated_get(C.evaluated_depsgraph_get())); D.objects.remove(t)
            if n.startswith('Brillo') or n=='Arco_azul': a=np.ones(len(me.vertices))
            else: a=ao(me,tree)
            a=.35+.65*np.clip(a*1.08,0,1); base=lin(hx)
            # la sombra se tine hacia el propio color en vez de ir a gris
            c=base[None,:]**(1+(1-a[:,None])*.6)*a[:,None]
        parts.append((me,c,gl))
    build(k,piv,par,parts)
# parpado: media esfera aplastada que gira sobre el eje X. A 180 grados queda escondida dentro del cuerpo
def grid(f,nu,nv):
    V=[f(i/nu,j/nv) for i in range(nu+1) for j in range(nv+1)]; q=nv+1
    F=[(i*q+j,i*q+j+1,(i+1)*q+j+1,(i+1)*q+j) for i in range(nu) for j in range(nv)]
    me=D.meshes.new('g'); me.from_pydata(V,[],F); me.update(); return me
def orient(me,cen):
    if sum((p.center-cen).dot(p.normal) for p in me.polygons)<0: me.flip_normals()
    return me
R=.462
def pinta(me,hx,gl): return [(me,np.tile(lin(hx) if isinstance(hx,str) else hx,(len(me.vertices),1)),gl)]
build('Parpados',EYE,'Cuerpo',[])   # vacio que en la web se aplasta en profundidad
def media(r):
    m=orient(grid(lambda a,b:(r*math.cos(math.pi*a),-r*math.sin(math.pi*a)*math.sin(math.pi*b),r*math.sin(math.pi*a)*math.cos(math.pi*b)),24,12),Vector())
    m.transform(Matrix.Translation(EYE)); return m
build('Parpado',EYE,'Parpados',pinta(media(R),'F8D9BA',.15))
build('Parpado_bajo',EYE,'Parpados',pinta(media(R*.995),'F8D9BA',.15))
build('Visera',EYE,'Parpados',pinta(media(R*1.004),'34313C',.35))
def tubo(P,rad,n=8):
    P=[Vector(p) for p in P]; V=[];F=[]
    for i,p in enumerate(P):
        t=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized(); y=Vector((0,1,0)); y=(y-t*y.dot(t)).normalized(); q=t.cross(y); r=float(rad[i] if hasattr(rad,'__len__') else rad)
        V+=[p+r*(q*math.cos(2*math.pi*j/n)+y*math.sin(2*math.pi*j/n)) for j in range(n)]
    for i in range(len(P)-1):
        for j in range(n): k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    F+=[tuple(range(n)),tuple((len(P)-1)*n+j for j in range(n))]
    me=D.meshes.new('t'); me.from_pydata(V,[],F); me.update()
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return me
def bulto(pts,h,cen,y0=0):
    """silueta (x,z) abombada hacia el frente"""
    n=len(pts); V=[];F=[]; S=(1,.96,.85,.65,.4,.03)
    for s_ in S: V+=[(cen[0]+x*s_,cen[1]-y0-h*math.sqrt(max(0,1-s_**2)),cen[2]+z*s_) for x,z in pts]
    for i in range(len(S)-1):
        for j in range(n): k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    me=D.meshes.new('b'); me.from_pydata(V,[],F); me.update()
    if sum(p.normal.y*p.area for p in me.polygons)>0: me.flip_normals()
    return me
T=np.linspace(0,2*math.pi,40,endpoint=False)
fy=lambda x,z:-.4*math.sqrt(max(0,R*R-x*x-z*z))-.012
mv=lambda me:(me.transform(Matrix.Translation(EYE)),me)[1]
u=np.linspace(0,1,25)
arcp=[(.27*math.cos(q),fy(.27*math.cos(q),.2*math.sin(q)-.12),.2*math.sin(q)-.12) for q in math.pi*(.12+.76*u)]
fin=lambda r,k=.45:[r*max(.12,math.sin(math.pi*min(.97,max(.03,x))))**k for x in u]
build('Arco_ojo',EYE,'Cuerpo',pinta(mv(tubo(arcp,fin(.028))),'40231F',.1))
# ojos especiales
hx=[(.0165*16*math.sin(t)**3,.0165*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))+.03) for t in T]
build('Ojo_corazon',EYE,'Cuerpo',pinta(bulto(hx,.09,EYE,.115),'FF2F55',.8))
st=[]
for i in range(10):
    q=math.pi/2+i*math.pi/5; r=.33 if i%2==0 else .165; st.append((r*math.cos(q),r*math.sin(q)))
st2=[]
for i in range(10):   # puntas redondeadas
    p0,p1,p2=(np.array(st[j%10]) for j in (i-1,i,i+1)); a0,a1=p1+(p0-p1)*.22,p1+(p2-p1)*.22
    st2+=[tuple((1-t)**2*a0+2*t*(1-t)*p1+t*t*a1) for t in (0,.33,.67,1)]
build('Ojo_estrella',EYE,'Cuerpo',pinta(bulto(st2,.09,EYE,.115),'FFC21F',.8))
q=np.linspace(.4,5.2*math.pi,64); rr=.36*q/q[-1]
esp=[(r*math.cos(a),-(.02+.10*(1-(r/.425)**2))-.012,r*math.sin(a)) for r,a in zip(rr,q)]
build('Ojo_espiral',EYE,'Cuerpo',pinta(mv(tubo(esp,.021,6)),'FFF1DC',.1))
# ceja de enfado en V
w=np.linspace(-1,1,33); V_=[(.40*x,-.725-.085*math.exp(-(x*2.0)**2),.70+.17*abs(x)**1.1-.075*max(0,abs(x)-.55)**1.0*2) for x in w]
build('Ceja_V',(0,-.75,.74),'Cuerpo',pinta(tubo(V_,[.040*max(.15,1-abs(x)**5)*(1-.25*abs(x)) for x in w]),'40231F',.1))
# pico cerrado con mueca, y boca redonda de sorpresa
bola=lambda c,s:(lambda m:(m.transform(Matrix.Translation(c)@Matrix.Diagonal((*s,1))),orient(m,Vector(c)))[1])(grid(lambda a,b:(math.sin(math.pi*b)*math.cos(2*math.pi*a),math.sin(math.pi*b)*math.sin(2*math.pi*a),math.cos(math.pi*b)),16,9))
def sobre(x,z):  # punto en la superficie del bulto del pico
    return -.80-.18*math.sqrt(max(0,1-(x/.235)**2-((z+.475)/.115)**2))-.004
mue=[(.17*x,sobre(.17*x,-.452-.062*x*x),-.452-.062*x*x) for x in np.linspace(-1,1,21)]
build('Boca_triste',PICO,'Cuerpo',pinta(bola((0,-.80,-.475),(.235,.18,.115)),'F0760C',.4)+pinta(tubo(mue,[.020*max(.2,1-abs(x)**4) for x in np.linspace(-1,1,21)]),'6B2A08',0))
an=[(.105*math.cos(t),-.84,-.505+.125*math.sin(t)) for t in np.linspace(0,2*math.pi,25)]
build('Boca_o',(0,-.80,-.43),'Cuerpo',pinta(tubo(an,.042,8),'FF8A12',.4)+pinta(bola((0,-.82,-.505),(.10,.03,.12)),'7A1710',0)+pinta(bola((0,-.835,-.56),(.06,.03,.045)),'F2604F',.4))
# mejillas y gotas
el=lambda a,b:[(a*math.cos(t),b*math.sin(t)) for t in T[::2]]
for k_,sx in (('Mejilla_izquierda',1),('Mejilla_derecha',-1)):
    c_=(sx*.755,-.648,-.44); build(k_,c_,'Cuerpo',pinta(bulto(el(.145,.095),.022,c_),'FF8F86',.05))
go=[(.055*math.sin(t)*(1-.0*t)*math.sin(t/2)**1.3*1.25,.10*math.cos(t)) for t in T]
for k_ in ('Gota_1','Gota_2'): build(k_,(0,-.8,0),'Cuerpo',pinta(bulto(go,.05,(0,-.8,0)),'3FA9F5',1))
# ---------- objetos: se modelan centrados en el origen y la web los coloca. Frente = -Y, arriba = +Z
def torno(prof,n=16):
    """perfil [(radio, z)] girado sobre el eje Z"""
    V=[(r*math.cos(2*math.pi*j/n),r*math.sin(2*math.pi*j/n),z) for r,z in prof for j in range(n)]; F=[]
    for i in range(len(prof)-1):
        for j in range(n): k=(j+1)%n; F.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    return cierra(V,F)
def cierra(V,F):
    me=D.meshes.new('o'); me.from_pydata(V,[],F); me.update()
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return me
def losa(w,h,d,r=.05,b=.012,n=4):
    """placa de esquinas redondas en el plano XZ, grosor d en Y, borde biselado b"""
    c=[]
    for cx,cz,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(n+1): a=math.radians(a0+90*i/n); c.append((cx*(w/2-r)+r*math.cos(a),cz*(h/2-r)+r*math.sin(a)))
    m=len(c); an=[(b,-d/2),(0,-d/2+b),(0,d/2-b),(b,d/2)]; V=[]
    for q,y in an: V+=[(x*(1-2*q/w),y,z*(1-2*q/h)) for x,z in c]
    F=[(i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j) for i in range(3) for j in range(m)]+[tuple(range(m)),tuple(3*m+j for j in range(m))]
    return cierra(V,F)
def en(me,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=(1,1,1)):
    me.transform(Matrix.Translation((x,y,z))@Euler([math.radians(q) for q in (rx,ry,rz)]).to_matrix().to_4x4()@Matrix.Diagonal((*s,1))); return me
def esfera(x,y,z,a,b,c_,n=14,m=8): return en(orient(grid(lambda q,w_:(math.sin(math.pi*w_)*math.cos(2*math.pi*q),math.sin(math.pi*w_)*math.sin(2*math.pi*q),math.cos(math.pi*w_)),n,m),Vector()),x,y,z,s=(a,b,c_))
def cosa(nombre,partes,padre='Cuerpo'): build(nombre,(0,0,0),padre,sum((pinta(*q) for q in partes),[]))
circ=lambda r,n=28,y=0:[(r*math.cos(2*math.pi*i/n),y,r*math.sin(2*math.pi*i/n)) for i in range(n+1)]
# lupa: centro del aro en el origen, mango hacia abajo
cosa('Lupa',[(tubo(circ(.36),.055,8),'E4322D',.8),(en(torno([(0,-.36),(.045,-.36),(.045,-.46),(.07,-.48),(.075,-.78),(.055,-.84),(0,-.85)],12)),'27396F',.5)])
# tableta: pantalla hacia el frente con una marca de verificacion
cosa('Tablet',[(losa(.86,.62,.07,.07),'22305F',.6),(en(losa(.74,.50,.012,.04,.004),y=-.038),'EAF2FF',.3),
  (tubo([(-.27,-.052,.02),(-.21,-.052,-.05),(-.10,-.052,.09)],.026,6),'2FB67C',.3)]+[(en(losa(.30-.06*i,.045,.01,.02,.003),x=.13-.03*i,y=-.047,z=.12-.12*i),'9DB4E8',.2) for i in range(3)])
# taza con cafe, asa a la derecha
cosa('Taza',[(torno([(0,-.17),(.15,-.17),(.18,-.14),(.19,.16),(.165,.165),(.155,.10)],20),'FFFFFF',.7),(torno([(.193,-.02),(.196,.0),(.196,.06),(.193,.08)],20),'FF8A12',.5),
  (torno([(.156,.10),(.0,.101)],20),'5A3018',.7),(tubo([(.18,0,.09),(.27,0,.09),(.31,0,0),(.27,0,-.08),(.17,0,-.09)],.028,6),'FFFFFF',.7)])
# destornillador: punta hacia arriba, mango centrado en el origen
cosa('Destornillador',[(torno([(0,-.20),(.05,-.20),(.075,-.16),(.06,-.05),(.075,.06),(.05,.14),(.03,.15)],10),'FF8A12',.6),(torno([(.024,.14),(.024,.44),(.034,.47),(.02,.54),(0,.545)],8),'AEB6C6',1)])
# microfono: bola en el origen, mango hacia abajo
cosa('Micro',[(esfera(0,0,0,.15,.15,.15,14,9),'8C97B4',.9),(torno([(.128,-.10),(.15,-.115),(.15,-.155),(.128,-.17)],14),'FFC21F',.6),(torno([(0,-.16),(.10,-.16),(.075,-.5),(.06,-.56),(0,-.565)],12),'27396F',.6)])
# flor: cabeza en el origen, tallo hacia abajo
pet=[]
for i in range(6):
    a=60*i; pet.append((en(esfera(0,0,0,.115,.05,.15,10,6),x=.15*math.cos(math.radians(a)),z=.15*math.sin(math.radians(a)),ry=90-a),'FF5F86',.15))
cosa('Flor',pet+[(esfera(0,-.03,0,.095,.06,.095,12,6),'FFC21F',.2),(tubo([(0,.02,-.05),(.02,.03,-.3),(-.01,.03,-.55),(.0,.03,-.72)],.022,6),'3F9B4B',.2),(en(esfera(0,0,0,.055,.02,.13,8,6),x=.09,y=.03,z=-.42,ry=50),'4FB35A',.2)])
# portatil visto por detras (Cubit teclea detras de la tapa); el origen es el borde de la bisagra en el suelo
cosa('Portatil',[(en(losa(1.15,.74,.05,.06),y=.36,z=.03,rx=90),'8E98AE',.7),(en(losa(1.15,.62,.045,.06),y=-.09,z=.33,rx=14),'3A456F',.7),(en(tubo(circ(.10,20),.022,6),y=-.115,z=.34,rx=14),'EAF2FF',.4),(en(esfera(0,0,0,.05,.02,.05,10,6),y=-.115,z=.34,rx=14),'1E86E6',.6)],'Cubit')
# bombilla, centro del cristal en el origen
cosa('Bombilla',[(torno([(0,.30),(.09,.285),(.19,.22),(.25,.11),(.255,0),(.21,-.12),(.13,-.23),(.115,-.29)],18),'FFD23F',.9),(torno([(.12,-.28),(.13,-.31),(.11,-.33),(.13,-.36),(.11,-.38),(.125,-.41),(.07,-.46),(0,-.47)],14),'8A93A8',.9)],'Cubit')
cosa('Tic',[(tubo([(-.30,0,.02),(-.29,0,.01),(-.10,0,-.20),(-.06,0,-.19),(.30,0,.26),(.31,0,.27)],.085,10),'22A565',.6)],'Cubit')
cosa('Equis',[(tubo([(-.24*q,0,-.24),(-.23*q,0,-.23),(0,0,0),(.23*q,0,.23),(.24*q,0,.24)],.085,10),'E2262A',.6) for q in (1,-1)],'Cubit')
for o in list(D.objects):
    if o.name not in out.objects: D.objects.remove(o)
D.orphans_purge(do_recursive=True)
for k,(e,_) in nodes.items(): e.name=k
mat=D.materials.new('Cubit'); mat.use_nodes=True
nt=mat.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); v=nt.nodes.new('ShaderNodeVertexColor'); v.layer_name='Color'; nt.links.new(v.outputs[0],b.inputs['Base Color'])
for o in out.objects:
    if o.type=='MESH': o.data.materials.clear(); o.data.materials.append(mat)
bpy.ops.wm.save_as_mainfile(filepath=H+'/cubit_web.blend')
bpy.ops.export_scene.gltf(filepath=H+'/cubit_web_sin_comprimir.glb',export_format='GLB',export_yup=True,export_animations=False,export_texcoords=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False)
