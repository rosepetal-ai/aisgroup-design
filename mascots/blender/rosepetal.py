# Gato largo (rosepetal), cuarta version (codos). Trazado sobre la foto del peluche; las piezas que mueve la animacion
# (Cabeza, Cola, Brazo_*) quedan donde las tenia la primera version y los pies apoyan en z=0.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from lib import *
O,W,PK,BR='F7A551','F8EADD','F58FAE','7C300A'; U=151.8; CX,SU=122,703       # px por unidad, centro y suelo de la foto
q=lambda X,Y,y=0:np.array([(X-CX)/U,y,(SU-Y)/U]); T=lambda s:trz(s,lambda X,Y:((X-CX)/U,(SU-Y)/U),8)

# ---------- felpa: pelo corto, trama y aguas del tejido (coordenadas de reposo: no resbala al deformar la malla) ----------
def felpa(name='Felpa'):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes.new; L=nt.links.new; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); I=b.inputs
    I['Roughness'].default_value=.92; I['Specular IOR Level'].default_value=.12; I['Sheen Weight'].default_value=.22; I['Sheen Roughness'].default_value=.45
    at=N('ShaderNodeAttribute'); at.attribute_name='Reposo'; cv=N('ShaderNodeAttribute'); cv.attribute_name='Col'
    def ruido(esc,det,est=(1,1,1)):
        mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=est; n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=esc; n.inputs['Detail'].default_value=det; L(at.outputs['Vector'],mp.inputs['Vector']); L(mp.outputs[0],n.inputs['Vector']); return n.outputs[0]
    pelo_=ruido(75,3,(1,1,.42)); aguas=ruido(7,3); grano=ruido(190,1)
    def mr(s,a,c):
        r=N('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.3; r.inputs['From Max'].default_value=.7; r.inputs['To Min'].default_value=a; r.inputs['To Max'].default_value=c; L(s,r.inputs['Value']); return r.outputs[0]
    def op(k,a,c): o=N('ShaderNodeMath'); o.operation=k; L(a,o.inputs[0]); L(c,o.inputs[1]) if not isinstance(c,(int,float)) else setattr(o.inputs[1],'default_value',c); return o.outputs[0]
    v=op('MULTIPLY',mr(pelo_,.93,1.06),mr(aguas,.97,1.03)); hs=N('ShaderNodeHueSaturation'); L(cv.outputs['Color'],hs.inputs['Color']); L(v,hs.inputs['Value']); L(hs.outputs[0],I['Base Color'])
    h=op('ADD',pelo_,op('MULTIPLY',grano,.5)); bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=.38; bp.inputs['Distance'].default_value=.016; L(h,bp.inputs['Height']); L(bp.outputs[0],I['Normal']); return m
P=felpa()
def acabado(o,costuras=(),arruga=None,ancho=.013,hondo=.011):
    """hunde y oscurece las costuras, anade arrugas suaves y guarda la posicion de reposo"""
    me=o.data; n=len(me.vertices); V=np.empty(n*3,np.float32); me.vertices.foreach_get('co',V); V=V.reshape(-1,3).astype(float); Nn=np.empty(n*3,np.float32); me.vertices.foreach_get('normal',Nn); Nn=Nn.reshape(-1,3)
    g=np.zeros(n)
    for f in costuras: g=np.maximum(g,np.exp(-(f(V)/ancho)**2))
    d=-hondo*g+(arruga(V) if arruga else 0); V+=Nn*np.reshape(d,(-1,1)); a=me.color_attributes['Col']; K=np.empty(n*4,np.float32); a.data.foreach_get('color',K); K=K.reshape(-1,4); K[:,:3]*=1-g[:,None]*np.array([.28,.42,.5]); a.data.foreach_set('color',K.ravel())
    me.vertices.foreach_set('co',V.astype(np.float32).ravel()); me.attributes.new('Reposo','FLOAT_VECTOR','POINT').data.foreach_set('vector',V.astype(np.float32).ravel()); me.update()
    BV[o.name]=BVHTree.FromPolygons(V.tolist(),[p.vertices[:] for p in me.polygons]); return o
# Manchas sobre el cuerpo desenrollado: entre X=49 y 195 se dibuja como en la foto; mas alla sigue por el costado hacia la espalda
def des(X,Y): d=X-CX; t=math.asin(max(-1,min(1,d/73))) if abs(d)<73 else math.copysign(math.pi/2+(abs(d)-73)/73,d); return (t*73/U,(SU-Y)/U)
def manto(s): Q=trz(s,des,10); return lambda p:sd2(np.c_[np.arctan2(p[:,0],-p[:,1])*73/U,p[:,2]],Q)
dosD=lambda ej,a,b,r,cond:(lambda p:np.maximum(C([(*a,0),(*b,0)],r)[0](np.c_[p[:,ej],0*p[:,0]]),cond(p)))

# ---------- cuerpo ----------
sc_='189,152 194,220 193,300 194,380 196,460 198,550 194,602 180,636 156,653 122,657 90,653 64,638 50,604 48,560 50,480 53,400 55,300 54,230 52,170 53,152 64,130 90,118 122,115 154,118 178,130 189,152'
panza=manto('83,100 | 83,158 88,170 87,190 74,220 49,243 18,264 4,298 18,334 49,356 70,402 77,440 70,478 56,520 52,568 62,608 82,637 108,650 132,651 156,640 176,612 185,575 183,540 170,505 154,468 147,440 154,408 172,378 195,350 226,332 240,298 226,264 195,245 170,224 152,196 145,172 150,152 | 155,100 | 83,100')
def arr(p):
    t=np.arctan2(p[:,0],-p[:,1]); z=p[:,2]; g=lambda c,s:np.exp(-((z-c)/s)**2)
    return .0055*np.sin(z*23+1.3*np.sin(2.2*t+z*2.)+.8*np.sin(5*t))*(g(1.72,.42)+.7*g(3.1,.28)+.35)*sm(.35,.7,z)*(.6+.4*np.sin(3*t+z*4))
pata=lambda s:[(C([(s*.27,-.02,.50),(s*.315,-.06,.26),(s*.345,-.10,.125)],[.19,.125,.118]),.10,O)]
puntera=lambda p:(p[:,2]-.155-.25*(np.abs(p[:,0])-.34)*-1)
cu=esculpe('Cuerpo',[(POLI(T(sc_),.41,.40),0,O)]+pata(-1)+pata(1),P,.013,[(panza,W),(puntera,W)],suave=3)
acabado(cu,[panza,lambda p:np.where(p[:,2]<.4,puntera(p),9),lambda p:np.where((p[:,1]>.1)&(p[:,2]>.35),p[:,0],9)],arr)

# ---------- cabeza (piezas en coordenadas de mundo; al final se cuelgan del grupo) ----------
CAB=(0,-.03,3.86); antes=set(col.objects)
sh='47,118 49,96 55,76 66,60 80,50 100,45 122,43 146,45 164,53 178,68 187,90 191,118 191,142 184,163 160,178 122,182 84,178 60,163 49,142 47,118'
cara=manto('118,81 126,86 136,102 150,110 170,113 195,113 224,117 240,128 226,141 195,149 180,163 164,200 | 80,200 | 64,162 49,152 18,146 4,133 18,124 49,122 72,119 92,112 102,100 110,86 118,81')
ray=[dosD([0,1],((X-CX)/U,-.225),((X+g-CX)/U,.10),.024,lambda p:q(0,70)[2]-p[:,2]) for X,g in ((102,-6),(117.5,0),(133,5))]
ray+=[dosD([1,2],(a,q(0,Y+4)[2]),(b,q(0,Y-3)[2]),.026,lambda p,s=s:.25-s*p[:,0]) for s in (-1,1) for Y,a,b in ((76,-.20,.0),(92,-.13,.06))]
ca=acabado(esculpe('Cabeza_malla',[(POLI(T(sh),.43,.34),0,O)],P,.0095,[(cara,W)]+[(f,BR) for f in ray],suave=3,soft=.7),[cara,lambda p:np.where((p[:,1]>.1)&(p[:,2]>3.6),p[:,0],9)])
for n,t in (('izquierda','66,72 62.5,58 61,42 63,30 68,25.5 74,28 92,46 | 88,62 66,72'),('derecha','177,74 180,60 181,46 178,35 171,28.5 165,31 148,46 | 154,62 177,74')):
    Q=T(t); borde=lambda p,Q=Q:np.maximum(sd2(p[:,[0,2]],Q)+.008,p[:,1]+.01)
    acabado(esculpe('Oreja_'+n,[(POLI(Q,.07,.09,.0),0,O),(E((Q[:,0].mean(),-.115,Q[:,1].mean()+.02),(.085,.07,.12)),.05,None,'-')],P,.008,[(borde,PK)]),[borde],ancho=.008,hondo=.004)
for X,Y,s in ((90.5,96.7,-1),(147.5,96.3,1)):
    e,d=normal(ca,q(X,Y),(0,-1,0)); ojo(f'Ojo_{s}',e-d*.004,d,.042,[(1,'17120F')],.42,brillos=[(-.3,.36,.13,.13,'CFC8C4')],m=mat('Ojo_bordado',vcol=True,rough=.42,spec=.3))
e,d=normal(ca,q(117,117.4),(0,-1,0)); acabado(esculpe('Nariz',[(E(e,(.042,.020,.034)),0,'EE86A8')],P,.004))
nuevas=[o for o in col.objects if o not in antes]
with grupo('Cabeza',CAB) as cab: pass
for o in nuevas:
    o.data.transform(Matrix.Translation([-c for c in CAB])); o.parent=cab

# ---------- brazos: Hombro_* baja o sube el brazo entero y Codo_* lo flexiona ----------
CODO,ANCHO=.21,.11
# poses con los brazos bajados: {pieza: (giro del hombro, giro del codo)}, en grados XYZ
POSE=dict(relajada=dict(derecho=((-63.,-132.,104.),(45.,0.,0.)),izquierdo=((-55.,137.,-92.),(45.,0.,0.))),patas_juntas=dict(derecho=((-29.,-116.,63.),(85.,0.,0.)),izquierdo=((-23.,126.,-55.),(85.,0.,0.))))
for n,s,pts,rs,mu,pa in (('derecho',-1,[(76,170,-.17),(57,161,-.21),(42,141,-.24),(29,116,-.25)],[.165,.142,.122,.108],(36.5,131.5),(27,118)),('izquierdo',1,[(166,166,-.17),(180,144,-.21),(190,121,-.24),(197.5,100,-.25)],[.168,.148,.126,.110],(193,114.5),(198,102))):
    c=[q(*p) for p in pts]; h=c[-1]-c[-2]; h/=np.linalg.norm(h); w=q(*mu,-.24); a0=set(col.objects)
    f=lambda p,h=h,w=w:-(p-w)@h
    a=acabado(esculpe('Brazo_'+n,[(C(*curva(c,24,rs)),0,O),(E(c[-1]+h*.015,(.122,.108,.125)),.05,W)],P,.0095,[(f,W)],suave=3),[f],lambda p,c=c:.006*np.sin(38*((p-c[0])@(c[1]-c[0])/np.linalg.norm(c[1]-c[0]))+4*p[:,0])*np.exp(-(np.linalg.norm(p-c[1],axis=1)/.2)**2))
    r=np.array([h[2],0,-h[0]]); r/=np.linalg.norm(r); g=math.degrees(math.atan2(h[0],h[2])); o0=q(*pa)
    for i,(x,z,rx,rz) in enumerate(((0,-.022,.040,.030),(-.040,.028,.0115,.021),(-.0135,.043,.012,.025),(.0135,.043,.012,.025),(.040,.028,.0115,.021))):
        e,d=normal(a,o0+r*x+np.array([h[0],0,h[2]])/np.hypot(h[0],h[2])*z,(0,-1,0))
        acabado(esculpe(f'Almohadilla_{n}_{i}',[(E(e,(rx,.010,rz),(0,g,0)),0,'E8609A')],P,.0035))
    with grupo('Hombro_'+n,c[0]) as ho: pass
    # codo: gancho con peso suave sobre la malla. En reposo su giro es 0; X+ flexiona hacia delante, Z gira el antebrazo
    cc,rr=curva(c,60,rs); l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(cc,axis=0),axis=1))]; k=int(np.searchsorted(l,CODO)); ce=cc[k]; ar_=c[-1]-ce; ar_/=np.linalg.norm(ar_)
    ex=np.cross(ar_,[0,-1,0]); ex/=np.linalg.norm(ex); M=Matrix(np.stack([ex,np.cross(ar_,ex),ar_],1).tolist()).to_4x4(); M.translation=Vector(ce)
    co=bpy.data.objects.new('Codo_'+n,None); co.empty_display_type='SPHERE'; co.empty_display_size=.16; col.objects.link(co); co.parent=ho; co.matrix_parent_inverse=Matrix.Translation(-Vector(c[0]))@M
    V=np.array([v.co[:] for v in a.data.vertices]); tg=cc[min(k+1,59)]-cc[k-1]; tg/=np.linalg.norm(tg); we=sm(-ANCHO,ANCHO,(V-ce)@tg); vg=a.vertex_groups.new(name='Antebrazo')
    for i,x in enumerate(we):
        if x>0: vg.add([i],float(x),'REPLACE')
    hk=a.modifiers.new('Codo','HOOK'); hk.object=co; hk.vertex_group='Antebrazo'; hk.falloff_type='NONE'; hk.strength=1; hk.matrix_inverse=M.inverted()
    cs=a.modifiers.new('Suaviza_pliegue','CORRECTIVE_SMOOTH'); cs.iterations=12; cs.factor=.5; cs.smooth_type='LENGTH_WEIGHTED'
    for k_,v_ in POSE.items(): ho['pose_'+k_],co['pose_'+k_]=v_[n]
    ho['giro_brazo_abajo_grados']=s*120.      # se conserva de la v3
    for o in [o for o in col.objects if o not in a0 and o not in (ho,co)]:
        if o is a: o.parent=ho; o.matrix_parent_inverse=Matrix.Translation(-Vector(c[0]))
        else: o.parent=co; o.matrix_parent_inverse=M.inverted()

# ---------- cola: mismo recorrido que la primera version ----------
c,r=curva([(0,.24,.52),(0,.40,.408),(-.008,.60,.27),(.012,.80,.165),(.085,.94,.130),(.25,1.055,.127),(.43,1.115,.135)],40,[.10,.108,.112,.114,.114,.112,.098]); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))]
def largo(p): D=((p[:,None]-c[None])**2).sum(2); i=np.clip(D.argmin(1),1,len(c)-2); t=c[i+1]-c[i-1]; t/=np.linalg.norm(t,axis=1)[:,None]; return L[i]+((p-c[i])*t).sum(1)
b1,b2=lambda p:largo(p)-.40,lambda p:.88-largo(p)
acabado(esculpe('Cola',[(C(c,r),0,O)],P,.011,[(b1,BR),(b2,BR)],suave=3),[b1,b2])

if os.environ.get('POSE'):      # POSE=relajada o patas_juntas: solo para comprobar
    for o in col.objects:
        if 'pose_'+os.environ['POSE'] in o: o.rotation_euler=[rad(v) for v in o['pose_'+os.environ['POSE']]]
    bpy.context.view_layer.update()
termina('rosepetal',6,3,sombra=.75)
