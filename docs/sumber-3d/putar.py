# Enam bunga yang berputar di bagian "Setiap bunga sudah punya kalimatnya".
# Setiap bunga simetris tiga arah, jadi putaran 120 derajat tersambung tanpa patah.
from buket import *
import sys,os,time
T3=2*math.pi/3
EKSPOR=os.environ.get('EKSPOR')=='1'; K3=range(1) if EKSPOR else range(3)
def putarZ(P,a):
    c,s=math.cos(a),math.sin(a); Q=P.copy(); Q[...,0]=P[...,0]*c-P[...,1]*s; Q[...,1]=P[...,0]*s+P[...,1]*c; return Q
def tiga(lst): return [(putarZ(P,k*T3),a) for P,a in lst for k in K3]
def tigaP(lst): return [(putarZ(P,k*T3),a) for P,a in lst for k in range(3)]
def attr(u,v,s,sh): return {'v':np.broadcast_to(v,sh).copy(),'u':np.broadcast_to(u,sh).copy(),'s':np.broadcast_to(s,sh).copy()}
def pusatkan(ob,ind,g='s'): ob.parent=ind; ob['g']=g; return ob
def batang(ind,titik,r,mat,ujung=None,n=40,g='s',sisi=17):
    if EKSPOR: sisi=9; n=6 if n<30 else 9
    C=np.array(titik,float); k=len(C); L=[]
    for t in np.linspace(0,1,n):
        q=t*(k-1); i=min(int(q),k-2); f=q-i; p=[C[max(i-1,0)],C[i],C[i+1],C[min(i+2,k-1)]]
        L.append(.5*((2*p[1])+(-p[0]+p[2])*f+(2*p[0]-5*p[1]+4*p[2]-p[3])*f*f+(-p[0]+3*p[1]-3*p[2]+p[3])*f**3))
    X=np.array(L); D=np.gradient(X,axis=0); D/=np.linalg.norm(D,axis=1)[:,None]; ref=np.array([.31,.95,.07]); A=np.cross(D,ref); A/=np.linalg.norm(A,axis=1)[:,None]; B=np.cross(D,A)
    th=np.linspace(0,2*math.pi,sisi)[None,:]; rr=np.interp(np.linspace(0,1,n),[0,1],[r,ujung or r])[:,None]
    P=X[:,None,:]+(np.cos(th)*rr)[...,None]*A[:,None,:]+(np.sin(th)*rr)[...,None]*B[:,None,:]
    return pusatkan(obj(gabung('batang',[(P,attr(0*th,np.linspace(0,1,n)[:,None],0,P.shape[:2]))],mat)),ind,g)
HJ=lambda n='hijau':mat_kelopak(n,(.020,.048,.014),(.036,.080,.022),(.055,.105,.030),sss=.12,rough=.42,trans=.12,sheen=.05,rad=(.3,.6,.2))
DN=lambda n='daunr':mat_kelopak(n,(.014,.042,.014),(.024,.072,.022),(.040,.090,.030),sss=.06,rough=.36,trans=.16,sheen=0,rad=(.3,.6,.2))

# ---------- 1 mawar
def b_mawar(ind):
    B=mat_kelopak('bordo',(.045,.002,.006),(.200,.006,.020),(.340,.018,.040)); out=[]; J=14
    inti=[kelopak((i/46)**.85,i*R(137.5),random.Random(900+i),buka=1,nu=17 if EKSPOR else 26,nv=20 if EKSPOR else 26) for i in range(13)]; pusatkan(obj(gabung('mi',inti,B),(0,0,0),None,1.30,solid=.005),ind,'p')
    for j in range(J):
        s=.30+.70*(j/(J-1)); th=j*R(47.5)
        out.append(kelopak(min(s,1),th,random.Random(700+j),buka=random.Random(j).uniform(.96,1.06),nu=31 if EKSPOR else 34,nv=22 if EKSPOR else 30))
    pusatkan(obj(gabung('m',tiga(out),B),(0,0,0),None,1.30,solid=.005),ind)
    h,d=HJ(),DN(); batang(ind,[(0,0,-.10),(0,0,-1.4),(0,0,-4.2)],.085,h,.075,g='p')
    # kelopak hijau di bawah bunga
    for k in K3:
        for a,sk in ((0,.62),(T3/2,.5)): pusatkan(obj(daun('sep',h,1.0,.17,-.5,.2,nu=9,nv=16),(0,0,-.16),Euler((R(-22),0,k*T3+a)),sk*1.5,solid=.006),ind)
    for k in K3:
        a=k*T3+.5
        for j,(z,e,sk) in enumerate(((-1.15,12,1.25),(-1.95,22,1.05))):
            aa=a+j*1.05; q=Matrix.Rotation(aa,3,'Z')@Matrix.Rotation(R(e),3,'X'); pusatkan(obj(daun('dm',d,1.15,.40,.35,.32,nu=17,nv=26),(0,0,z),q,sk,solid=.006),ind)
# ---------- 2 tulip
def kel_tulip(dalam,seed,nu=33 if EKSPOR else 34,nv=46 if EKSPOR else 44):
    rng=random.Random(seed); u=np.linspace(-1,1,nu)[None,:]; v=np.linspace(0,1,nv)[:,None]; H=1.92*(.965 if dalam else 1)
    hv=np.linspace(0,1,401); hr=np.interp(hv,[0,.05,.16,.34,.55,.76,.90,1],[.05,.26,.51,.665,.70,.62,.505,.41]); kr=np.hanning(91); hr=np.convolve(np.concatenate([2*hr[0]-hr[90:0:-1],hr,2*hr[-1]-hr[-2:-92:-1]]),kr/kr.sum(),'same')[90:-90]; r=np.interp(v,hv,hr); r=r*(.90 if dalam else 1.0)
    W=1.30*np.sin(np.pi*np.clip(v,0,1)**.60)**.50*(1-.16*v)+.10*(1-v)**3
    ph=u*W*(.90 if dalam else 1)
    r2=r+(.030 if not dalam else -.01)*np.abs(u)**2.2*ss(.2,.9,v)-.045*np.exp(-(u/.09)**2)*ss(.1,.5,v)*(1-v*.5)+.020*np.sin(u*5+rng.uniform(0,6))*v**2+.05*ss(.86,1,v)*(0 if dalam else 1)
    z=H*v-.10*np.abs(u)**2.4*v*H*.8+.018*np.sin(u*9+rng.uniform(0,6))*v**3
    P=np.stack([r2*np.cos(ph),r2*np.sin(ph),np.broadcast_to(z,ph.shape)],-1); return P,attr(u,v,.4 if dalam else .85,ph.shape)
def b_tulip(ind):
    M=mat_kelopak('tulip',(.74,.50,.20),(.74,.115,.155),(.86,.36,.34),sss=.34,trans=.30,sheen=.22,rough=.40)
    a=kel_tulip(False,3); b=kel_tulip(True,9); out=tiga([(putarZ(a[0],0),a[1])])+tiga([(putarZ(b[0],T3/2),b[1])])
    pusatkan(obj(gabung('t',out,M),(0,0,-.95),None,1.08,solid=.010),ind)
    h=HJ(); d=mat_kelopak('dtulip',(.035,.085,.045),(.060,.130,.070),(.095,.165,.085),sss=.14,rough=.40,trans=.18,sheen=.08,rad=(.3,.6,.2)); batang(ind,[(0,0,-.95),(0,0,-2.4),(0,0,-5)],.105,h,.12,g='p')
    for k in K3:
        for j,(z,e,sk,l) in enumerate(((-4.15,66,1.0,.40),(-4.5,74,1.12,.36))): pusatkan(obj(daun('dt',d,3.1,l,.26,.55,nu=17,nv=40,runcing=.35),(0,0,z),Matrix.Rotation(k*T3+.35+j*1.05,3,'Z')@Matrix.Rotation(R(e),3,'X'),sk,solid=.010),ind)
# ---------- 3 lily
def kel_lily(dalam,seed,nu=21 if EKSPOR else 30,nv=34 if EKSPOR else 48):
    rng=random.Random(seed); u=np.linspace(-1,1,nu)[None,:]; v=np.linspace(0,1,nv)[:,None]; L=2.02 if dalam else 1.98
    t=np.linspace(0,1,260); ph=np.interp(t,[0,.22,.5,.75,1],[13,20,50,92,138 if dalam else 150]); ph=np.convolve(np.pad(ph,20,'edge'),np.ones(41)/41,'valid'); dl=t[1]
    rr=.085+np.cumsum(np.sin(np.radians(ph)))*dl*L; zz=np.cumsum(np.cos(np.radians(ph)))*dl*L; rho=np.interp(v,t,rr); z=np.interp(v,t,zz); pv=np.radians(np.interp(v,t,ph))
    W=(.47 if dalam else .33)*np.sin(np.pi*np.clip(v,0,1)**.80)**.78*(1-.10*v)+.075*(1-v)**2
    lat=u*W; f=[rng.uniform(0,6) for _ in range(4)]
    n=.16*(np.abs(u)**1.7)*W/.4*(1-.55*v)-.045*np.exp(-(u/.12)**2)*np.sin(np.pi*v)+(.045 if dalam else .018)*np.sin(v*15+f[0]+2.4*np.sign(u))*np.abs(u)**2.5*ss(.15,.5,v)*(1-ss(.9,1,v))
    # n searah sisi dalam kelopak
    rad=rho-n*np.cos(pv); zz2=z+n*np.sin(pv)
    P=np.stack([np.broadcast_to(rad,lat.shape),lat,np.broadcast_to(zz2,lat.shape)],-1); return P,attr(u,v,.7 if dalam else .3,lat.shape)
def mat_lily():
    m=mat_kelopak('lily',(.72,.66,.36),(.88,.78,.76),(.90,.84,.82),sss=.34,trans=.26,sheen=.12,rough=.44,rad=(1,.5,.45)); nt=m.node_tree; lk=nt.links; hs=[n for n in nt.nodes if n.bl_idname=='ShaderNodeHueSaturation'][0]; r=[n for n in nt.nodes if n.bl_idname=='ShaderNodeValToRGB'][0]; r.color_ramp.elements[-1].color=(.80,.62,.60,1)
    u=node(nt,'ShaderNodeAttribute',attribute_name='u'); v=node(nt,'ShaderNodeAttribute',attribute_name='v'); ab=node(nt,'ShaderNodeMath',operation='ABSOLUTE'); lk.new(u.outputs['Fac'],ab.inputs[0])
    a=node(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); a.inputs[1].default_value=.02; a.inputs[2].default_value=.74; a.inputs[3].default_value=1; a.inputs[4].default_value=0; lk.new(ab.outputs[0],a.inputs[0])
    b=node(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); b.inputs[1].default_value=.10; b.inputs[2].default_value=.34; lk.new(v.outputs['Fac'],b.inputs[0]); c=node(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); c.inputs[1].default_value=.98; c.inputs[2].default_value=.62; lk.new(v.outputs['Fac'],c.inputs[0])
    x=node(nt,'ShaderNodeMath',operation='MULTIPLY'); y=node(nt,'ShaderNodeMath',operation='MULTIPLY'); lk.new(a.outputs[0],x.inputs[0]); lk.new(b.outputs[0],x.inputs[1]); lk.new(x.outputs[0],y.inputs[0]); lk.new(c.outputs[0],y.inputs[1]); w=node(nt,'ShaderNodeMath',operation='MULTIPLY'); w.inputs[1].default_value=.86; lk.new(y.outputs[0],w.inputs[0])
    mx=node(nt,'ShaderNodeMix',data_type='RGBA'); lk.new(w.outputs[0],mx.inputs['Factor']); lk.new(r.outputs['Color'],mx.inputs[6]); mx.inputs[7].default_value=(.62,.050,.135,1)
    # bintik
    cm=node(nt,'ShaderNodeCombineXYZ'); p1=node(nt,'ShaderNodeMath',operation='MULTIPLY'); p1.inputs[1].default_value=6; p2=node(nt,'ShaderNodeMath',operation='MULTIPLY'); p2.inputs[1].default_value=21; lk.new(u.outputs['Fac'],p1.inputs[0]); lk.new(v.outputs['Fac'],p2.inputs[0]); lk.new(p1.outputs[0],cm.inputs[0]); lk.new(p2.outputs[0],cm.inputs[1])
    vo=node(nt,'ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=1.15; lk.new(cm.outputs[0],vo.inputs['Vector']); th=node(nt,'ShaderNodeMath',operation='LESS_THAN'); th.inputs[1].default_value=.20; lk.new(vo.outputs['Distance'],th.inputs[0]); d=node(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); d.inputs[1].default_value=.60; d.inputs[2].default_value=.40; lk.new(v.outputs['Fac'],d.inputs[0]); e=node(nt,'ShaderNodeMath',operation='MULTIPLY'); lk.new(th.outputs[0],e.inputs[0]); lk.new(d.outputs[0],e.inputs[1]); e2=node(nt,'ShaderNodeMath',operation='MULTIPLY'); lk.new(e.outputs[0],e2.inputs[0]); lk.new(b.outputs[0],e2.inputs[1]); e3=node(nt,'ShaderNodeMath',operation='MULTIPLY'); e3.inputs[1].default_value=.8; lk.new(e2.outputs[0],e3.inputs[0])
    m2=node(nt,'ShaderNodeMix',data_type='RGBA'); lk.new(e3.outputs[0],m2.inputs['Factor']); lk.new(mx.outputs[2],m2.inputs[6]); m2.inputs[7].default_value=(.26,.008,.035,1); lk.new(m2.outputs[2],hs.inputs['Color']); return m
def b_lily(ind):
    M=mat_lily(); h=HJ(); d=DN(); ser=mat_polos('sari',(.52,.62,.30),.45,Subsurface_Weight=.2); ant=mat_polos('kepala',(.30,.060,.016),.8); pis=mat_polos('putik',(.60,.66,.34),.35); stg=mat_polos('stigma',(.30,.10,.12),.3)
    a=kel_lily(True,4); b=kel_lily(False,7); me=gabung('l',tigaP([a])+tigaP([(putarZ(b[0],T3/2),b[1])]),M)
    def satu(q,loc,sk):
        e=bpy.data.objects.new('bunga',None); bpy.context.scene.collection.objects.link(e); e.parent=ind; e.location=loc; e.rotation_euler=q.to_euler(); e.scale=(sk,)*3
        obj(me,solid=.012,parent=e)
        for i in range(6):
            th=i*T3/2+.28; o=random.Random(i); rr=.50+o.uniform(-.03,.03); zz=1.46+o.uniform(-.05,.05); c,s=math.cos(th),math.sin(th); pts=[(0.04*c,.04*s,.1),(.10*c,.10*s,.7),(.27*c,.27*s,1.18),(rr*c,rr*s,zz)]; batang(e,pts,.020,ser,.012,n=20)
            q2=Matrix.Rotation(th,3,'Z')@Matrix.Rotation(R(62),3,'Y')@Matrix.Rotation(R(16),3,'Z'); u=np.linspace(0,2*math.pi,13)[None,:]; v=np.linspace(0,math.pi,11)[:,None]; P=np.stack([.048*np.sin(v)*np.cos(u),.055*np.sin(v)*np.sin(u),np.broadcast_to(.175*np.cos(v),(11,13))],-1); obj(gabung('an',[(P,{})],ant),(rr*c,rr*s,zz),q2@Matrix.Rotation(R(90),3,'X'),parent=e)
        batang(e,[(0,0,.1),(.02,0,.8),(.10,.03,1.35),(.22,.05,1.74)],.030,pis,.026,n=20)
        for k in range(3): a_=k*T3; P=np.stack([.062*np.sin(v)*np.cos(u),.052*np.sin(v)*np.sin(u),np.broadcast_to(.045*np.cos(v),(11,13))],-1); obj(gabung('st',[(P,{})],stg),(.23+.045*math.cos(a_),.05+.045*math.sin(a_),1.76),parent=e)
    for k in K3:
        q=Matrix.Rotation(k*T3,3,'Z')@Matrix.Rotation(R(64),3,'Y'); dr=q@Vector((0,0,1)); satu(q,dr*.62+Vector((0,0,-.12)),.86); batang(ind,[(0,0,-.95),tuple(dr*.25+Vector((0,0,-.50))),tuple(dr*.66+Vector((0,0,-.12)))],.055,h,.075,n=20)
    # kuncup di tengah
    u=np.linspace(0,2*math.pi,40)[None,:]; v=np.linspace(0,1,40)[:,None]; rr=.235*np.sin(np.pi*v**.80)**.8*(1+.10*np.cos(3*u))+.02*(1-v); P=np.stack([rr*np.cos(u),rr*np.sin(u),np.broadcast_to(1.55*v,rr.shape)],-1); KM=mat_kelopak('kuncup',(.16,.26,.08),(.52,.46,.30),(.72,.46,.44),sss=.3,trans=0); pusatkan(obj(gabung('ku',[(P,attr(0*u,v,.5,rr.shape))],KM),(0,0,.25)),ind,'p'); batang(ind,[(0,0,-.95),(0,0,-.2),(0,0,.3)],.055,h,g='p')
    batang(ind,[(0,0,-.9),(0,0,-2.5),(0,0,-5)],.085,h,.10,g='p')
    for k in K3:
        for j,(z,e,sk) in enumerate(((-1.25,10,1.1),(-1.75,-4,1.25),(-2.35,14,1.35))): pusatkan(obj(daun('dl',d,1.5,.22,.5,.35,nu=13,nv=30,runcing=.6),(0,0,z),Matrix.Rotation(k*T3+j*.75+.5,3,'Z')@Matrix.Rotation(R(e),3,'X'),sk,solid=.007),ind)
# ---------- 4 hydrangea
def tebar(n,cmin,seed,iters=160):
    """n titik per sektor pada kubah, saling menjauh, simetris tiga arah."""
    g=np.random.default_rng(seed); z=g.uniform(cmin,1,n); a=g.uniform(0,T3,n); X=np.stack([np.sqrt(1-z*z)*np.cos(a),np.sqrt(1-z*z)*np.sin(a),z],-1)
    for it in range(iters):
        S=np.concatenate([putarZ(X[None],k*T3)[0] for k in range(3)]); D=X[:,None]-S[None]; r2=(D**2).sum(-1)+1e-9; r2[np.arange(n),np.arange(n)]=1e9; F=(D/(r2**2)[...,None]).sum(1); F-= (F*X).sum(1)[:,None]*X; st=.055*(1-it/iters)+.004; X=X+F/np.linalg.norm(F,axis=1)[:,None]*st*np.minimum(1,np.linalg.norm(F,axis=1)/40)[:,None]; X[:,2]=np.maximum(X[:,2],cmin); X/=np.linalg.norm(X,axis=1)[:,None]
    return X
def mat_hyd():
    m=mat_kelopak('hyd',(.70,.74,.70),(.30,.34,.72),(.34,.36,.78),sss=.30,trans=.28,sheen=.1,rough=.5,rad=(.5,.5,1)); nt=m.node_tree; lk=nt.links; hs=[n for n in nt.nodes if n.bl_idname=='ShaderNodeHueSaturation'][0]; r=[n for n in nt.nodes if n.bl_idname=='ShaderNodeValToRGB'][0]; r.color_ramp.elements[-1].color=(.28,.28,.66,1)
    s=node(nt,'ShaderNodeAttribute',attribute_name='s'); r2=node(nt,'ShaderNodeValToRGB'); e=r2.color_ramp.elements; e[0].position=.0; e[0].color=(.17,.27,.66,1); e[1].position=1; e[1].color=(.66,.28,.52,1); x=e.new(.45); x.color=(.36,.32,.74,1); x=e.new(.75); x.color=(.52,.36,.74,1); lk.new(s.outputs['Fac'],r2.inputs['Fac'])
    mx=node(nt,'ShaderNodeMix',data_type='RGBA'); v=node(nt,'ShaderNodeAttribute',attribute_name='v'); q=node(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); q.inputs[1].default_value=.05; q.inputs[2].default_value=.42; q.inputs[4].default_value=.92; lk.new(v.outputs['Fac'],q.inputs[0]); lk.new(q.outputs[0],mx.inputs['Factor']); lk.new(r.outputs['Color'],mx.inputs[6]); lk.new(r2.outputs['Color'],mx.inputs[7]); lk.new(mx.outputs[2],hs.inputs['Color']); return m
def b_hydrangea(ind):
    M=mat_hyd(); RR=1.50; X=tebar(58,-.42,5); out=[]; biji=[]
    NU,NV=(7,9) if EKSPOR else (11,13); u=np.linspace(-1,1,NU)[None,:]; v=np.linspace(0,1,NV)[:,None]
    for i,x in enumerate(X):
        o=random.Random(i*7+1); warna=o.random()**1.0*.55+.45*(.5+.5*x[2])*o.uniform(.3,1); sk=o.uniform(.30,.37); N=(Vector(x)+Vector([o.gauss(0,.20) for _ in range(3)])).normalized(); q=np.array(N.to_track_quat('Z','Y').to_matrix()@Matrix.Rotation(o.uniform(0,6.28),3,'Z')); rad=RR*o.uniform(.88,1.04)*np.array([1,1,.86])
        for k in range(4):
            W=.60*np.sin(np.pi*np.clip(v,0,1)**.62*.93)**.72+.05*(1-v); xx=.05+v*1.0-.10*u**2*v; yy=u*W*.98; zz=.10*np.sin(v*2.2)+.16*v**2*o.uniform(-.5,1)+.10*(u**2)*v*o.uniform(.2,1)+.025*np.sin(u*5+o.uniform(0,6))*v+.03*(k%2)
            P=np.stack([np.broadcast_to(xx,(NV,NU)),np.broadcast_to(yy,(NV,NU)),np.broadcast_to(zz,(NV,NU))],-1)*sk; P=putarZ(P,k*math.pi/2); P=P@q.T+x*rad; out.append((P,attr(u,v,warna,(NV,NU))))
        a=np.linspace(0,2*math.pi,9)[None,:]; b=np.linspace(0,math.pi,7)[:,None]; P=np.stack([.030*np.sin(b)*np.cos(a),.030*np.sin(b)*np.sin(a),np.broadcast_to(.026*np.cos(b)+.03,(7,9))],-1)@q.T+x*rad; biji.append((P,attr(0*a,b/3.2,.3,(7,9))))
    pusatkan(obj(gabung('h',tiga(out),M),(0,0,-.15),solid=.006),ind); pusatkan(obj(gabung('hb',tiga(biji),mat_polos('biji',(.52,.60,.50),.5)),(0,0,-.15)),ind)
    a=np.linspace(0,2*math.pi,40)[None,:]; b=np.linspace(0,math.pi,24)[:,None]; P=np.stack([1.28*np.sin(b)*np.cos(a),1.28*np.sin(b)*np.sin(a),np.broadcast_to(1.08*np.cos(b),(24,40))],-1); pusatkan(obj(gabung('inti',[(P,{})],mat_polos('inti',(.030,.036,.075),.9)),(0,0,-.15)),ind,'p')
    h,d=HJ(),DN(); batang(ind,[(0,0,-1),(0,0,-2.5),(0,0,-5)],.11,h,g='p')
    for k in K3:
        for j,(z,e,sk) in enumerate(((-1.35,4,1.0),(-2.0,12,1.05))): pusatkan(obj(daun('dh',d,2.0,.78,.40,.22,nu=21,nv=34,runcing=.55),(0,0,z),Matrix.Rotation(k*T3+.5+j*1.05,3,'Z')@Matrix.Rotation(R(e),3,'X'),sk,solid=.008),ind)
# ---------- 5 anyelir
def kel_anyelir(s,theta,rng,nu=61 if EKSPOR else 64,nv=16 if EKSPOR else 26):
    u=np.linspace(-1,1,nu)[None,:]; v=np.linspace(0,1,nv)[:,None]; L=lerp(1.20,1.30,s)*rng.uniform(.95,1.05)
    f=[rng.uniform(0,6) for _ in range(6)]; gg=.5+.5*np.sign(np.sin(u*34+f[0]))*np.abs(np.sin(u*34+f[0]))**.7
    ell=1-.10*np.abs(u)**2.2-.040*gg-.03*np.sin(u*7+f[1]); vv=v*ell
    base=lerp(4,34,s); tip=lerp(22,112,s**1.15)+rng.uniform(-6,6); t=np.linspace(0,1.1,200); ph=base+(tip-base)*ss(.25,1.05,t)**1.2; dl=t[1]; rr=.02+np.cumsum(np.sin(np.radians(ph)))*dl*L; zz=np.cumsum(np.cos(np.radians(ph)))*dl*L; rho=np.interp(vv,t,rr); z=np.interp(vv,t,zz); pv=np.radians(np.interp(vv,t,ph))
    W=.085+.66*ss(.30,1.0,vv)**1.25; lat=u*W; fr=(ss(.42,1.0,vv)**1.5)*(.125*np.sin(u*9.5+f[2])+.070*np.sin(u*17+f[3])+.030*np.sin(u*31+f[4])); rad=rho+fr*np.cos(pv)-.05*np.abs(u)**2*vv; z=z-fr*np.sin(pv)*.9
    c,q=math.cos(theta),math.sin(theta); P=np.stack([rad*c-lat*q,rad*q+lat*c,z],-1); return P,attr(u,vv,s,lat.shape)
def b_anyelir(ind):
    M=mat_kelopak('any',(.62,.16,.12),(.78,.245,.205),(.90,.60,.52),sss=.34,trans=.30,sheen=.2,rough=.55); out=[]; J=16
    inti=[kel_anyelir(.02+.012*i,i*R(137.5),random.Random(800+i),nu=33 if EKSPOR else 48) for i in range(13)]; pusatkan(obj(gabung('ai',inti,M),(0,0,-.72),None,1.20,solid=.004),ind,'p')
    for j in range(J): s=.14+.86*(j/(J-1))**.86; out.append(kel_anyelir(s,j*R(44.5),random.Random(300+j)))
    pusatkan(obj(gabung('a',tiga(out),M),(0,0,-.72),None,1.22,solid=.004),ind)
    h=mat_kelopak('hijau2',(.060,.110,.060),(.085,.145,.085),(.120,.180,.105),sss=.12,rough=.5,trans=.08,sheen=.1,rad=(.3,.6,.2)); u=np.linspace(0,2*math.pi,40)[None,:]; v=np.linspace(0,1,26)[:,None]; rr=np.interp(v,[0,.08,.4,.85,1],[.09,.20,.235,.265,.31])*(1+.03*np.cos(6*u)); P=np.stack([rr*np.cos(u),rr*np.sin(u),np.broadcast_to(.98*v,rr.shape)],-1); pusatkan(obj(gabung('ky',[(P,attr(0*u,v,.5,rr.shape))],h),(0,0,-1.22)),ind,'p')
    batang(ind,[(0,0,-1.2),(0,0,-2.6),(0,0,-5)],.075,h,.085,g='p')
    for k in K3:
        for j,(z,e,sk) in enumerate(((-1.95,30,.9),(-2.75,38,1.1))): pusatkan(obj(daun('da',h,1.7,.105,.9,.5,nu=9,nv=34,runcing=.5),(0,0,z),Matrix.Rotation(k*T3+.4+j*1.05,3,'Z')@Matrix.Rotation(R(e),3,'X'),sk,solid=.010),ind)
    for z in (-1.95,-2.75):
        P=np.stack([.115*np.sin(np.pi*v)**.5*np.cos(u)+.0,.115*np.sin(np.pi*v)**.5*np.sin(u),np.broadcast_to(.16*(v-.5),rr.shape)],-1); pusatkan(obj(gabung('ru',[(P,attr(0*u,v,.5,rr.shape))],h),(0,0,z)),ind,'p')
# ---------- 6 baby's breath
def b_baby(ind):
    W=mat_kelopak('putih',(.62,.60,.44),(.86,.82,.80),(.92,.89,.87),sss=.4,trans=.3,sheen=.1); h=mat_polos('tb',(.12,.20,.07),.5); fl=[]; NB=7 if EKSPOR else 14
    for k in range(4): fl.append(gabung(f'bb{k}',[kelopak((i/(NB-1))**.8,i*R(137.5),random.Random(k*50+i),nu=4 if EKSPOR else 9,nv=5 if EKSPOR else 9,lebar=1.25 if EKSPOR else 1) for i in range(NB)],W))
    a=np.linspace(0,2*math.pi,13)[None,:]; b=np.linspace(0,math.pi,9)[:,None]
    if EKSPOR: a=np.linspace(0,2*math.pi,8)[None,:]; b=np.linspace(0,math.pi,6)[:,None]
    P=np.stack([np.sin(b)*np.cos(a),np.sin(b)*np.sin(a),np.broadcast_to(1.15*np.cos(b),(b.shape[0],a.shape[1]))],-1); kc=gabung('kc',[(P,attr(0*a,b/3.2,.5,(b.shape[0],a.shape[1])))],W)
    cu=bpy.data.curves.new('tangkai','CURVE'); cu.dimensions='3D'; cu.bevel_depth=1; cu.bevel_resolution=1; cu.materials.append(h)
    def garis(A,B,m,r0,r1):
        for k in K3:
            s=cu.splines.new('POLY'); NP=4 if EKSPOR else 8; s.points.add(NP)
            for j in range(NP+1):
                t=j/NP; p=Matrix.Rotation(k*T3,3,'Z')@(A.lerp(B,t)+m*math.sin(t*math.pi)); s.points[j].co=(*p,1); s.points[j].radius=lerp(r0,r1,t)
    def taruh(me,p,q,sk):
        for k in K3: Z=Matrix.Rotation(k*T3,3,'Z'); pusatkan(obj(me,Z@p,Z@q,sk),ind)
    rng=random.Random(12); X=tebar(17,-.06,3)
    for i,x in enumerate(X):
        d=Vector(x); pu=Vector((d.x*1.50,d.y*1.50,d.z*1.42-.05))*rng.uniform(.72,1.06); A=Vector((0,0,-2.5+rng.uniform(0,1.5))); tg=A.lerp(pu,.60)+Vector((0,0,.18)); garis(A,tg,Vector((d.x,d.y,0))*.12,.022,.014)
        for j in range(rng.randint(7,9)):
            e=(d+Vector([rng.gauss(0,.55) for _ in range(3)])).normalized(); p=pu+e*rng.uniform(.16,.50); garis(tg,p,e*.04,.010,.006)
            if j%4==3: taruh(kc,p,Euler((rng.uniform(0,6),rng.uniform(0,6),0)).to_matrix(),rng.uniform(.040,.055))
            else: q=(e*1.0+d*.5+Vector((0,-.1,.2))).normalized().to_track_quat('Z','Y').to_matrix()@Matrix.Rotation(rng.uniform(0,6),3,'Z'); taruh(rng.choice(fl),p-e*.02,q,rng.uniform(.115,.165))
    garis(Vector((.03,0,-5)),Vector((.02,0,-1.5)),Vector((0,0,0)),.034,.028)
    o=bpy.data.objects.new('tangkai',cu); bpy.context.scene.collection.objects.link(o); o.parent=ind
#            pembuat, ketinggian kamera(derajat), tinggi titik tuju, perbesaran, eksposur
BUNGA={'mawar':(b_mawar,38,-.22,1.17,.25),'tulip':(b_tulip,13,-.30,1.08,.05),'lily':(b_lily,18,-.16,.88,-.05),'hydrangea':(b_hydrangea,20,-.40,.90,.0),'anyelir':(b_anyelir,30,-.36,1.14,.0),'baby':(b_baby,14,-.26,.91,-.1)}
def siapkan(nama,w,h,spp):
    f,el,tz,k,ex=BUNGA[nama]; sc=mulai(w,h,spp,ex); ind=bpy.data.objects.new('induk',None); sc.collection.objects.link(ind); f(ind)
    lampu((-4.5,-5,6.5),(0,0,.2),820,2.4,(1,.91,.83)); lampu((5,3,4),(0,0,.2),900,1.4,(1,.62,.55)); lampu((-5,4,2.5),(0,0,.1),620,1.5,(1,.70,.76)); lampu((2.5,-7,-.5),(0,0,-.3),110,3,(1,.80,.78))
    e=R(el); D=11.5/k; kamera((0,-D*math.cos(e),tz+D*math.sin(e)),(0,0,tz),85); return sc,ind
if __name__=='__main__':
    mode=sys.argv[1]
    if mode=='uji':
        w,h,spp=int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); os.makedirs('/tmp/uji',exist_ok=True)
        for n in sys.argv[5:]:
            sc,ind=siapkan(n,w,h,spp); ind.rotation_euler=(0,0,R(20)); t=time.time(); simpan(f'/tmp/uji/{n}.png'); print('waktu',n,round(time.time()-t,1))
