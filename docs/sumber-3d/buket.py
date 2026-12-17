from bunga import *
def daun(name,mat,p=1.0,l=.42,lengk=.25,lipat=.18,nu=9,nv=14,runcing=1.0):
    u=np.linspace(-1,1,nu)[None,:]; v=np.linspace(0,1,nv)[:,None]
    w=l*np.sin(np.pi*v**.75)**(.75)*(1-.25*v*runcing)
    x=u*w; y=v*p; z=lengk*np.sin(v*2.2)*p*.5+(u*u)*w*lipat-.22*p*v**2+.008*np.sin(v*7+1)*u
    P=np.stack([np.broadcast_to(x,z.shape),np.broadcast_to(y,z.shape),z],-1)
    return gabung(name,[(P,{'v':np.broadcast_to(v,z.shape).copy(),'u':np.broadcast_to(u,z.shape).copy(),'s':np.zeros(z.shape)})],mat)
def mat_kertas(name,col,tebal=.0,rough=.72,trans=0.,kusut=.5):
    m=mat_polos(name,col,rough); nt=m.node_tree; lk=nt.links; p=nt.nodes['Principled BSDF']
    tc=node(nt,'ShaderNodeTexCoord'); n=node(nt,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=2; n.inputs['Distortion'].default_value=.6
    f=node(nt,'ShaderNodeTexNoise'); f.inputs['Scale'].default_value=120; f.inputs['Detail'].default_value=2
    lk.new(tc.outputs['Object'],n.inputs['Vector']); lk.new(tc.outputs['Object'],f.inputs['Vector'])
    b=node(nt,'ShaderNodeBump'); b.inputs['Strength'].default_value=kusut; b.inputs['Distance'].default_value=.10; lk.new(n.outputs[0],b.inputs['Height'])
    b2=node(nt,'ShaderNodeBump'); b2.inputs['Strength'].default_value=.12; b2.inputs['Distance'].default_value=.01; lk.new(f.outputs[0],b2.inputs['Height']); lk.new(b.outputs[0],b2.inputs['Normal']); lk.new(b2.outputs[0],p.inputs['Normal'])
    p.inputs['Sheen Weight'].default_value=.10; p.inputs['Sheen Tint'].default_value=(1,.7,.72,1)
    if trans:
        t=node(nt,'ShaderNodeBsdfTranslucent'); t.inputs['Color'].default_value=(*col,1); mx=node(nt,'ShaderNodeMixShader'); mx.inputs[0].default_value=trans
        lk.new(p.outputs[0],mx.inputs[1]); lk.new(t.outputs[0],mx.inputs[2]); lk.new(mx.outputs[0],nt.nodes['Material Output'].inputs['Surface'])
    return m
def radius(g): # g: jarak di sepanjang kertas dari pinggang
    return .30+np.where(g>0,.585*g-.024*g**2,0)
def lembar(th,top,sudut,lebar,off,rng,mat,bawah=1.35,nu=64,nv=56,angkat=.22):
    x=np.linspace(-1,1,nu)[None,:]; t=np.linspace(0,1,nv)[:,None]
    f=[rng.uniform(0,6) for _ in range(6)]
    H=top+sudut*(1-np.abs(x)**1.15)-.35*np.abs(x)**3+.05*np.sin(5*x+f[0])
    g=-bawah+(H+bawah)*t
    ang=th+x*lebar*np.where(g>0,1,1+.1*g)
    r=radius(g)+off
    r=r+np.where(g>0,angkat*np.abs(x)**4*(g/3),0)+.055*np.clip(g/2,0,1.4)*np.sin(6*x+f[1])+.03*np.clip(g/2,0,1.4)*np.sin(11*x+2*t+f[2])
    r=r+np.where(g>0,.16*ss(.78,1,t)**2*(1+.5*np.sin(3*x+f[3])),0)
    d=np.clip(-g,0,None); r=r+.36*d**1.1*(1+.34*np.sin(7*x+f[4])+.16*np.sin(13*x+f[5]))
    z=np.where(g>0,g*.80,g*.92)+np.where(g<0,.06*np.sin(9*x+f[1])*d,0)
    P=np.stack([r*np.cos(ang),r*np.sin(ang),z],-1)
    sh=P.shape[:2]
    me=gabung('kertas',[(P,{'v':np.broadcast_to(t,sh).copy()})],mat); return obj(me,solid=.012)
def pita(titik,lebar,mat,normal=None,n=90,puntir=None):
    T=np.linspace(0,1,n); C=np.array(titik,float); k=len(C)
    # Catmull-Rom
    def cr(t):
        t=t*(k-1); i=min(int(t),k-2); f=t-i; p=[C[max(i-1,0)],C[i],C[i+1],C[min(i+2,k-1)]]
        return .5*((2*p[1])+(-p[0]+p[2])*f+(2*p[0]-5*p[1]+4*p[2]-p[3])*f*f+(-p[0]+3*p[1]-3*p[2]+p[3])*f**3)
    X=np.array([cr(t) for t in T]); D=np.gradient(X,axis=0); D/=np.linalg.norm(D,axis=1)[:,None]
    N=np.array(normal or (0,-1,0),float); B=np.cross(D,N); B/=np.linalg.norm(B,axis=1)[:,None]; NN=np.cross(B,D)
    a=np.interp(T,np.linspace(0,1,len(puntir)),puntir) if puntir else np.zeros(n)
    W=B*np.cos(a)[:,None]+NN*np.sin(a)[:,None]
    u=np.linspace(-1,1,7)
    P=X[:,None,:]+W[:,None,:]*(u[None,:,None]*lebar)+NN[:,None,:]*(.05*lebar*np.cos(u*1.57))[None,:,None]
    return obj(gabung('pita',[(P,{})],mat),solid=.008,sub=1)

def rangkai(induk,detail=1.0,benih=5):
    rng=random.Random(benih)
    B=mat_kelopak('bordo',*BORDO); G=mat_kelopak('gelap',(.012,.0008,.003),(.052,.0025,.008),(.115,.006,.017)); K=mat_kelopak('pipi',*PIPI,sss=.35,trans=.28)
    var={'B':[mawar(f'b{i}',B,i+3,N=48,buka=o) for i,o in enumerate((1,.86,1.08))],'G':[mawar(f'g{i}',G,i+20,N=46,buka=o) for i,o in enumerate((.9,1.05))],'K':[mawar(f'k{i}',K,i+30,N=46,buka=o) for i,o in enumerate((1,1.12))]}
    C=Vector((0,0,1.30)); Rd=1.62; N=27; objs=[]
    susun='BBKBGBKBBGBKBBGBBKGBBKBGBBK'
    for i in range(N):
        c=1-(i+.35)/N*(1-math.cos(R(88))); th=i*R(137.5)+.5; sn=math.sqrt(1-c*c)
        d=Vector((sn*math.cos(th),sn*math.sin(th),c)); d=(d+Vector([rng.uniform(-.05,.05) for _ in range(3)])).normalized()
        sk=rng.uniform(.50,.60)*(1 if i<19 else .88)*(1.06 if susun[i]=='B' else .96)
        q=d.to_track_quat('Z','Y').to_matrix()@Matrix.Rotation(rng.uniform(0,6.28),3,'Z')
        o=obj(rng.choice(var[susun[i]]),C+d*(Rd*rng.uniform(.93,1.04)-.15),q,sk,solid=.0035); objs.append(o)
    # baby's breath
    W=mat_kelopak('putih',(.55,.42,.36),(.80,.72,.68),(.90,.85,.82),sss=.4,trans=.3,sheen=.1)
    fl=[gabung(f'bb{k}',[kelopak((i/11)**.8,i*R(137.5),random.Random(k*50+i),nu=6,nv=6) for i in range(12)],W) for k in range(3)]
    tangkai=mat_polos('tangkai',(.10,.16,.05),.55)
    bat=bpy.data.curves.new('batang','CURVE'); bat.dimensions='3D'; bat.bevel_depth=.0065; bat.materials.append(tangkai)
    def garis(a,b,m):
        s=bat.splines.new('POLY'); s.points.add(6)
        for j in range(7):
            t=j/6; p=a.lerp(b,t)+m*math.sin(t*math.pi); s.points[j].co=(*p,1)
    for k in range(int(58*detail)):
        c=rng.uniform(math.cos(R(88)),math.cos(R(34 if k%4 else 12))); th=rng.uniform(0,6.28); sn=math.sqrt(1-c*c); d=Vector((sn*math.cos(th),sn*math.sin(th),c)); pu=C+d*(Rd+rng.uniform(.10,.42)); ak=C+d*(Rd-.75)
        for j in range(rng.randint(11,18)):
            p=pu+Vector([rng.gauss(0,.135) for _ in range(3)])+d*rng.uniform(-.05,.16)
            objs.append(obj(rng.choice(fl),p,Euler([rng.uniform(0,6.28) for _ in range(3)]),rng.uniform(.040,.066)))
            garis(ak+(pu-ak)*.6,p,Vector([rng.gauss(0,.03) for _ in range(3)]))
    # daun eucalyptus dan daun mawar
    E1=mat_kelopak('euca',(.045,.080,.055),(.080,.130,.098),(.115,.165,.125),sss=.1,rough=.6,trans=.15,sheen=.15,rad=(.3,.6,.2)); D1=mat_kelopak('daun',(.010,.030,.010),(.018,.055,.018),(.03,.07,.022),sss=.05,rough=.38,trans=.12,sheen=0,rad=(.3,.6,.2))
    le=[daun('e1',E1,.40,.19,.16,.16,nu=15,nv=20,runcing=.15),daun('e2',E1,.34,.17,.30,.22,nu=15,nv=20,runcing=.15),daun('e3',E1,.37,.16,.05,.10,nu=15,nv=20,runcing=.3)]; ld=[daun('d1',D1,.9,.28,.35,.3,nu=15,nv=24),daun('d2',D1,.8,.26,.1,.34,nu=15,nv=24)]
    for k in range(13):
        th=k/13*6.283+rng.uniform(-.2,.2); el=R(rng.uniform(52,84)); d=Vector((math.sin(el)*math.cos(th),math.sin(el)*math.sin(th),math.cos(el))); a=C+d*1.1; naik=Vector((0,0,rng.uniform(.1,.5))); L=rng.uniform(1.25,1.75)
        garis(a,a+d*L+naik,Vector((0,0,.08)))
        for j in range(7):
            t=.34+.66*j/6; p=a.lerp(a+d*L+naik,t)+Vector((0,0,.08*math.sin(t*math.pi)))
            for sd in (-1,1):
                ar=(d*.55+d.cross(Vector((0,0,1))).normalized()*sd*rng.uniform(.6,1)+Vector((0,0,rng.uniform(-.1,.5)))).normalized()
                q=ar.to_track_quat('Y','Z').to_matrix()@Matrix.Rotation(rng.uniform(-.5,.5),3,'Y'); objs.append(obj(rng.choice(le),p,q,rng.uniform(.8,1.15)*(1.2-.55*t),solid=.003))
    for k in range(20):
        th=rng.uniform(0,6.28); el=R(rng.uniform(40,92)); d=Vector((math.sin(el)*math.cos(th),math.sin(el)*math.sin(th),math.cos(el))); ar=(d+Vector([rng.uniform(-.4,.4) for _ in range(3)])).normalized()
        q=ar.to_track_quat('Y','Z').to_matrix()@Matrix.Rotation(rng.uniform(-.8,.8),3,'Y'); objs.append(obj(rng.choice(ld),C+d*(Rd-.35),q,rng.uniform(.7,1),solid=.003))
    ob=bpy.data.objects.new('batang',bat); bpy.context.scene.collection.objects.link(ob); objs.append(ob)
    # kertas: dalam ke luar. Depan = -Y, lebih pendek.
    KB=mat_kertas('kbordo',(.105,.005,.017)); KH=mat_kertas('khitam',(.012,.006,.008),rough=.55); KP=mat_kertas('kpipi',(.62,.30,.29),rough=.6,trans=.35,kusut=.7)
    F=-math.pi/2
    for (th,top,su,lb,off,m) in [
        (F+math.pi+.15,3.0,.55,1.0,-.10,KP),(F+2.15,2.75,.55,.95,-.08,KP),(F-2.15,2.8,.5,.95,-.07,KP),
        (F+math.pi+.6,3.05,.85,1.0,-.02,KH),(F+1.75,2.75,.85,1.0,.0,KH),(F-1.75,2.8,.9,1.0,.01,KH),
        (F+math.pi-.45,3.2,.95,1.1,.05,KB),(F+2.2,2.9,.9,1.0,.06,KB),(F-2.1,2.9,.9,1.0,.07,KB),(F+1.35,2.4,.95,1.1,.09,KB),(F-1.3,2.45,.9,1.1,.11,KB),(F+.4,1.45,.6,1.1,.15,KB),(F-.45,1.4,.65,1.05,.19,KB)]:
        objs.append(lembar(th,top,su,lb,off,rng,m))
    # pita
    S=mat_polos('satin',(.70,.30,.29),.26,Sheen_Weight=.4,Anisotropic=.7,Specular_IOR_Level=.6)
    th=np.linspace(0,2*math.pi,24); objs.append(pita([(.535*math.cos(a),.535*math.sin(a),.02*math.sin(3*a)) for a in th],.085,S,normal=(0,0,1),puntir=[1.57,1.57],n=120))
    y=-.60
    objs.append(pita([(0,y,0),(-.35,y-.22,.30),(-.82,y-.16,.36),(-.92,y-.02,.05),(-.45,y-.10,-.04),(0,y-.04,0)],.10,S,normal=(0,-.5,.9),puntir=[.2,.5,1.2,.9,.3,.1]))
    objs.append(pita([(0,y,0),(.38,y-.24,.26),(.86,y-.14,.26),(.90,y-.02,-.05),(.45,y-.12,-.08),(0,y-.04,0)],.10,S,normal=(0,-.5,.9),puntir=[-.2,-.5,-1.2,-.9,-.3,-.1]))
    objs.append(pita([(0,y-.02,0),(-.18,y-.22,-.35),(-.42,y-.35,-.85),(-.25,y-.42,-1.35),(-.62,y-.30,-1.85),(-.95,y-.1,-2.1)],.095,S,puntir=[0,.4,-.3,.8,-.2,.9]))
    objs.append(pita([(0,y-.02,0),(.22,y-.25,-.32),(.36,y-.42,-.8),(.72,y-.40,-1.2),(.62,y-.25,-1.7),(1.05,y,-2.0)],.095,S,puntir=[0,-.5,.5,-.6,.4,-.7]))
    objs.append(pita([(-.07,y-.10,.07),(0,y-.14,0),(.07,y-.10,-.07)],.10,S,normal=(0,-1,0),n=20,puntir=[.2,.2]))
    if detail>=1: objs+=embun([o for o in objs if o.name[0] in 'bgk' and o.name[1].isdigit()],rng)
    for o in objs: o.parent=induk
    return objs

def embun(bunga,rng,per=46):
    """Butiran air di permukaan kelopak luar."""
    # air: tembus pandang, hanya pantulannya yang terlihat
    A=bpy.data.materials.new('air'); A.use_nodes=True; nt=A.node_tree; tr=node(nt,'ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.94,.90,.90,1); gl=node(nt,'ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.06; fr=node(nt,'ShaderNodeFresnel'); fr.inputs['IOR'].default_value=1.9; mx=node(nt,'ShaderNodeMixShader')
    nt.links.new(fr.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(gl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],nt.nodes['Material Output'].inputs['Surface'])
    me=bpy.data.meshes.new('tetes'); import bmesh; bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1); bm.to_mesh(me); bm.free(); me.materials.append(A); me.shade_smooth()
    out=[]; ce={}
    for o in bunga:
        if o.data.name not in ce:
            n=len(o.data.vertices); co=np.empty(n*3); o.data.vertices.foreach_get('co',co); no=np.empty(n*3); o.data.vertices.foreach_get('normal',no); v=np.empty(n); o.data.attributes['v'].data.foreach_get('value',v); s=np.empty(n); o.data.attributes['s'].data.foreach_get('value',s)
            co=co.reshape(-1,3); no=no.reshape(-1,3); ok=np.where((v>.55)&(v<.97)&(s>.25)&(np.abs(no[:,2])>.35))[0]; ce[o.data.name]=(co,no,ok)
        co,no,ok=ce[o.data.name]; M=o.matrix_basis
        for _ in range(per):
            i=ok[rng.randrange(len(ok))]; n=Vector(no[i]); n=n if n.z>0 else -n
            k=rng.choice((.008,.010,.012,.015,.019,.026)); q=(M.to_3x3()@n).normalized()
            d=obj(me,M@Vector(co[i])+q*(k*.35+.003),q.to_track_quat('Z','Y').to_matrix(),(k,k,k*.72)); out.append(d)
    return out
