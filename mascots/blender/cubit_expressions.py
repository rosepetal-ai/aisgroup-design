# Adds Cubit's expressions to the base model, one per timeline frame, named by a marker.
#   python cubit_expressions.py <cubit-base.blend> <cubit_web.blend> <cubit_poses.json> <out.blend>
# Every piece keeps its name, mesh and origin. The Rig_* empties move them: animate those, not the pieces.
# cubit_poses.json comes from the web Cubit's gestures (cubit_poses.mjs), so a render and the live mascot match.
import bpy,json,sys,math
from mathutils import Matrix,Vector,Quaternion
BASE,WEB,POSES,OUT=sys.argv[1:5]
bpy.ops.wm.open_mainfile(filepath=BASE); D=bpy.data; S=bpy.context.scene; col=D.collections['Cubit']
orig={o.name:o for o in col.objects}; root=orig['CUBIT_control']
with D.libraries.load(WEB) as (a,b): b.objects=a.objects
rig={}; extra=[]
for o in b.objects:
    if o.type=='EMPTY': n=o.name.split('.')[0]; rig[n]=o
    else: extra.append(o)
bpy.context.view_layer.update()
for n,o in rig.items(): o.name='Rig_'+n; col.objects.link(o); o.empty_display_size=.12; o.rotation_mode='QUATERNION'
bpy.context.view_layer.update()
rig['Cubit'].location=(0,0,-1.345); bpy.context.view_layer.update()
rest={n:o.matrix_world.copy() for n,o in rig.items()}
W={n:o.matrix_world.copy() for n,o in orig.items()}
MAPA={'Cuerpo':['Cuerpo_frontal','Carcasa_trasera','Aro_objetivo','Esclera','Arco_azul','Pico_superior'],'Cresta':['Cresta'],'Ala_izquierda':['Ala_izquierda'],'Ceja':['Ceja'],'Ojo':['Lente'],'Brillos':['Brillo_grande','Brillo_pequeno'],'Mandibula':['Pico_inferior','Boca','Lengua'],'Pata_izquierda':['Pata_izquierda'],'Pata_derecha':['Pata_derecha']}
def cuelga(o,n,w): o.parent=rig[n]; o.matrix_parent_inverse=rest[n].inverted(); o.matrix_world=w
for n,l in MAPA.items():
    for k in l: cuelga(orig[k],n,W[k])
cuelga(orig['Ala_derecha'],'Cuerpo',W['Ala_derecha'])
# right wing for every pose but the first: the left one mirrored (the sculpted right wing is fixed in its wave)
m=orig['Ala_izquierda'].data.copy(); m.transform(W['Ala_izquierda']); m.transform(Matrix.Scale(-1,4,(1,0,0))); m.flip_normals(); m.name='Ala_derecha_movil'
am=D.objects.new('Ala_derecha_movil',m); col.objects.link(am); cuelga(am,'Ala_derecha',Matrix())
rig['Cubit'].parent=root; rig['Cubit'].matrix_parent_inverse=root.matrix_world.inverted()
# extras: eyelids, special eyes, beaks, cheeks, drops and props
mv=D.materials.new('Extras'); mv.use_nodes=True; nt=mv.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); v=nt.nodes.new('ShaderNodeVertexColor'); v.layer_name='Color'
nt.links.new(v.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.5; b.inputs['Specular IOR Level'].default_value=.3
sustituidas={'m_'+n for n in MAPA}|{'m_Ala_derecha'}; piezas=[]
for o in extra:
    n=o.name.split('.')[0]
    if n in sustituidas: D.objects.remove(o); continue
    col.objects.link(o); k=n[2:]; o.name='Extra_'+k; o.data.materials.clear(); o.data.materials.append(D.materials['Crema cuerpo'] if k in('Parpado','Parpado_bajo') else mv); o.data.shade_smooth(); o['nodo']=k; piezas.append(o)
    if k in('Parpado','Parpado_bajo','Visera','Boca_triste','Boca_o','Gota_1','Gota_2'): x=o.modifiers.new('Subdiv','SUBSURF'); x.levels=x.render_levels=1
for n,l in MAPA.items():
    for k in l: orig[k]['nodo']=n; piezas.append(orig[k])
am['nodo']='Ala_derecha'; piezas.append(am)
# ---- one frame per expression, constant keys
P=json.load(open(POSES)); quat=lambda q:Quaternion((q[3],q[0],-q[2],q[1]))
rloc={n:o.matrix_local.copy() for n,o in rig.items()}
def padre(n):
    p=rig[n].parent; return next((k for k,v in rig.items() if v is p),None)
def llave(o,f,ps):
    for p in ps: o.keyframe_insert(p,frame=f)
def ver(o,f,k): o.hide_render=o.hide_viewport=not k; llave(o,f,['hide_render','hide_viewport'])
SIEMPRE_FUERA=[o for o in piezas if o.name.startswith('Extra_')]
S.timeline_markers.clear(); f=1; S.timeline_markers.new('welcome',frame=1)
for n,o in rig.items(): llave(o,1,['location','rotation_quaternion','scale'])
for o in piezas: ver(o,1,not(o.name.startswith('Extra_') or o is am))
ver(orig['Ala_derecha'],1,True)
for name,pose in P.items():
    f+=1; S.timeline_markers.new(name,frame=f)
    for n,o in rig.items():
        if n not in pose: continue
        t,q,s=pose[n]['t'],pose[n]['q'],pose[n]['s']
        o.location=(t[0],-t[2],t[1])
        o.rotation_quaternion=quat(q); o.scale=(s[0],s[2],s[1])
        if n=='Cubit': o.location=Vector((0,0,-1.345))
        llave(o,f,['location','rotation_quaternion','scale'])
    for o in piezas:
        n=o['nodo']; k=True
        while n: k=k and pose.get(n,{'v':True})['v']; n=padre(n)
        ver(o,f,k)
    ver(orig['Ala_derecha'],f,False)
for ac in D.actions:
    for l in ac.layers:
        for st in l.strips:
            for cb in st.channelbags:
                for fc in cb.fcurves:
                    for kp in fc.keyframe_points: kp.interpolation='CONSTANT'
S.frame_start=1; S.frame_end=f; S.frame_set(1)
D.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=OUT,compress=True); print('OK',f,'frames')
