# Adds Rosepetal's expressions to the base model, one per timeline frame, named by a marker.
#   python rosepetal_expressions.py <rosepetal-base.blend> <out.blend>
# Arms move with Hombro_* and Codo_*, the head with Cabeza. The closed eyes are the only new pieces.
import bpy,sys,math,json
import numpy as np
from mathutils import Vector,Matrix,Euler
BASE,OUT=sys.argv[1:3]
bpy.ops.wm.open_mainfile(filepath=BASE); D=bpy.data; S=bpy.context.scene; col=D.collections['Personaje']; O=D.objects
cab,root=O['Cabeza'],O['ROSEPETAL_control']
# closed eyes: a stitched arc over each eye, curved up (happy) or down (asleep)
hilo=D.materials.new('Ojo_hilo'); hilo.use_nodes=True; b=next(n for n in hilo.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=O['Ojo_1'].data.color_attributes['Col'].data[0].color[:] if 'Col' in O['Ojo_1'].data.color_attributes else (.01,.005,.004,1); b.inputs['Roughness'].default_value=.5
from mathutils.bvhtree import BVHTree
bvh=BVHTree.FromObject(O['Cabeza_malla'],bpy.context.evaluated_depsgraph_get())
def arco(nom,cx,cz,sg):
    n,k=33,12; V=[];F=[]
    P=[]
    for i in range(n):
        a=math.pi*(.10+.80*i/(n-1)); x=cx+.062*math.cos(a); z=cz+sg*(.052*math.sin(a)-.028); h=bvh.ray_cast(Vector((x,-3,z)),Vector((0,1,0)))[0]; P.append(Vector((x,h.y-.004,z)))
    for i,p in enumerate(P):
        t=(P[min(i+1,n-1)]-P[max(i-1,0)]).normalized(); u=t.cross(Vector((0,1,0))).normalized(); w=t.cross(u); r=.0105*max(.25,math.sin(math.pi*(i+.5)/n))**.4
        V+=[p+r*(u*math.cos(2*math.pi*j/k)+w*math.sin(2*math.pi*j/k)) for j in range(k)]
    for i in range(n-1): F+=[(i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j) for j in range(k)]
    F+=[tuple(range(k)),tuple((n-1)*k+j for j in range(k))[::-1]]
    me=D.meshes.new(nom); me.from_pydata(V,[],F); me.update(); me.shade_smooth(); me.materials.append(hilo); o=O.new(nom,me); col.objects.link(o); o.parent=cab; return o
ojos=[]
for s in (-1,1):
    vs=[v.co for v in O[f'Ojo_{s}'].data.vertices]; c=sum(vs,Vector())/len(vs)
    ojos.append((s,arco(f'Ojo_{s}_feliz',c.x,c.z,1),arco(f'Ojo_{s}_dormido',c.x,c.z,-1)))
HD,CD,HI,CI=(O[n] for n in('Hombro_derecho','Codo_derecho','Hombro_izquierdo','Codo_izquierdo'))
R=lambda o,p:tuple(o['pose_'+p]); rel=(R(HD,'relajada'),R(CD,'relajada'),R(HI,'relajada'),R(CI,'relajada')); jun=tuple(R(o,'patas_juntas') for o in(HD,CD,HI,CI)); Z=(0,0,0); up=(Z,Z,Z,Z)
mez=lambda a,b,k:tuple(tuple(math.degrees(v) for v in Euler([math.radians(q) for q in x]).to_quaternion().slerp(Euler([math.radians(q) for q in y]).to_quaternion(),k).to_euler()) for x,y in zip(a,b))
# expression: arms (right shoulder, right elbow, left shoulder, left elbow), head tilt (x nod forward, y roll, z turn), eyes, lean of the body
E=[('cheer',up,Z,'open',Z),('relaxed',rel,Z,'open',Z),('happy',up,(-6,7,0),'happy',(0,3,0)),('wave',(Z,Z,rel[2],rel[3]),(0,-7,-6),'open',Z),
 ('curious',jun,(0,14,10),'open',Z),('shy',jun,(11,-8,-12),'open',Z),('thanks',jun,(9,0,0),'happy',Z),('sleep',rel,(14,8,0),'asleep',Z),('sad',rel,(17,-4,0),'open',Z),
 ('look-up',rel,(-15,0,14),'open',Z),('present',(rel[0],rel[1],(0,75,0),(0,0,0)),(0,5,16),'open',Z),('lie-down',jun,(0,0,0),'open',(0,-90,0))]
K=lambda o,f,p:o.keyframe_insert(p,frame=f); S.timeline_markers.clear()
for f,(n,br,ca,ojo,cu) in enumerate(E,1):
    S.timeline_markers.new(n,frame=f)
    for o,r in zip((HD,CD,HI,CI),br): o.rotation_euler=[math.radians(v) for v in r]; K(o,f,'rotation_euler')
    cab.rotation_euler=[math.radians(v) for v in ca]; K(cab,f,'rotation_euler')
    M=Matrix.Rotation(math.radians(cu[1]),4,'Y')@Matrix.Rotation(math.radians(90),4,'X'); root.rotation_euler=M.to_euler(); root.location=(2.2,0,.47) if n=='lie-down' else (0,0,0); K(root,f,'rotation_euler'); K(root,f,'location')
    for s,fe,do in ojos:
        for o,k in ((O[f'Ojo_{s}'],ojo=='open'),(O[f'Ojo_{s}_brillo1'],ojo=='open'),(fe,ojo=='happy'),(do,ojo=='asleep')): o.hide_render=o.hide_viewport=not k; K(o,f,'hide_render'); K(o,f,'hide_viewport')
    so=O['Sombra_contacto']; so.hide_render=so.hide_viewport=n=='lie-down'; K(so,f,'hide_render'); K(so,f,'hide_viewport')
for ac in D.actions:
    for l in ac.layers:
        for st in l.strips:
            for cb in st.channelbags:
                for fc in cb.fcurves:
                    for kp in fc.keyframe_points: kp.interpolation='CONSTANT'
S.frame_start=1; S.frame_end=len(E); S.frame_set(1); bpy.ops.wm.save_as_mainfile(filepath=OUT,compress=True); print('OK')
