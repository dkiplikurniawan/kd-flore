# Pembuat bunga prosedural untuk Blender (Cycles).
import bpy, math, random, numpy as np
from mathutils import Vector, Matrix, Euler
R=math.radians
def lerp(a,b,t): return a+(b-a)*t
def ss(a,b,x):
    x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)

def mesh_grid(name,P,attr,mat,solid=0.006,sub=1):
    """P: (nv,nu,3)  attr: dict nama->(nv,nu)"""
    nv,nu,_=P.shape
    me=bpy.data.meshes.new(name); idx=np.arange(nv*nu).reshape(nv,nu)
    F=np.stack([idx[:-1,:-1],idx[:-1,1:],idx[1:,1:],idx[1:,:-1]],-1).reshape(-1,4)
    me.from_pydata(P.reshape(-1,3).tolist(),[],F.tolist())
    for k,a in attr.items():
        at=me.attributes.new(k,'FLOAT','POINT'); at.data.foreach_set('value',a.reshape(-1).astype(np.float32))
    me.materials.append(mat); me.shade_smooth()
    return me

def gabung(name,meshes,mat):
    V=[];F=[];A={};o=0
    for P,at in meshes:
        nv,nu,_=P.shape; idx=np.arange(nv*nu).reshape(nv,nu)+o
        V.append(P.reshape(-1,3)); F.append(np.stack([idx[:-1,:-1],idx[:-1,1:],idx[1:,1:],idx[1:,:-1]],-1).reshape(-1,4)); o+=nv*nu
        for k,a in at.items(): A.setdefault(k,[]).append(a.reshape(-1))
    V=np.concatenate(V);F=np.concatenate(F)
    me=bpy.data.meshes.new(name); me.from_pydata(V.tolist(),[],F.tolist())
    for k,a in A.items():
        at=me.attributes.new(k,'FLOAT','POINT'); at.data.foreach_set('value',np.concatenate(a).astype(np.float32))
    me.materials.append(mat); me.shade_smooth(); return me

def kelopak(s,theta,rng,buka=1.0,nu=26,nv=26,lebar=1.0,dasar=.26):
    u=np.linspace(-1,1,nu)[None,:]; v=np.linspace(0,1,nv)[:,None]
    L=lerp(.80,1.08,s)*rng.uniform(.95,1.05)
    ell=1-.26*np.abs(u)**2.5+.018*np.cos(u*7+rng.uniform(0,6))*(0.3+s)
    # ujung sedikit meruncing di tengah
    ell=ell+.05*np.exp(-(u/.16)**2)*s
    ell=ell+.010*np.sin(u*23+rng.uniform(0,6))*(.4+s)+.006*np.sin(u*41+rng.uniform(0,6))*s
    vv=v*ell
    base=lerp(16,80,s**.75); mid=lerp(-6,33*buka,s**1.4)+rng.uniform(-3,3)
    tip=mid+lerp(-28,98*buka,float(ss(.15,.95,np.array(s))))
    # integrasi profil
    t=np.linspace(0,1.05,240); ph=base+(mid-base)*ss(0,.42,t)+(tip-mid)*ss(.55,1.04,t)**1.5
    dl=t[1]-t[0]; rr=np.cumsum(np.sin(np.radians(ph)))*dl*L+lerp(.015,.10,s); zz=np.cumsum(np.cos(np.radians(ph)))*dl*L
    rho=np.interp(vv,t,rr); z=np.interp(vv,t,zz)
    W=lerp(.40,.74,s**.8)*lebar*rng.uniform(.94,1.06); h=W*(dasar+(1-dasar)*ss(0,.62,vv)**(1 if dasar>.2 else .62))
    Rc=np.maximum(rho,.10)*lerp(1.0,1.45,s)+.02
    b=np.clip(u*h/Rc,-2.7,2.7)
    rad=rho-Rc*(1-np.cos(b)); lat=Rc*np.sin(b)
    rad=rad+(.055*(1-s)+.03)*u*ss(.1,.7,vv)          # saling menyelip
    c=lerp(0,.15,float(ss(.3,1,np.array(s))))
    roll=np.abs(u)**3*vv**2; rad=rad+c*roll; z=z-c*.55*roll
    f1,f2=rng.uniform(0,6),rng.uniform(0,6); amp=.028*(.25+s)
    rad=rad+amp*vv**3*np.sin(u*4.2+f1)+amp*.5*vv**4*np.sin(u*9+f2); z=z+amp*.7*vv**3*np.sin(u*5.5+f2)
    z=z+lerp(.14,-.12,s)
    ct,st=math.cos(theta),math.sin(theta)
    P=np.stack([rad*ct-lat*st,rad*st+lat*ct,z],-1)
    return P,{'v':np.broadcast_to(vv,P.shape[:2]).copy(),'s':np.full(P.shape[:2],s),'u':np.broadcast_to(u,P.shape[:2]).copy()}

def mawar(name,mat,seed=1,N=48,buka=1.0):
    rng=random.Random(seed); out=[]
    for i in range(N):
        s=(i/(N-1))**.85; th=i*R(137.5)+rng.uniform(-.14,.14)
        out.append(kelopak(s,th,rng,buka=buka*rng.uniform(.94,1.06)))
    return gabung(name,out,mat)

def node(nt,t,**k):
    n=nt.nodes.new(t)
    for a,b in k.items(): setattr(n,a,b)
    return n

def mat_kelopak(name,dalam,tengah,tepi,sss=.22,rough=.52,trans=.22,sheen=.35,rad=(1,.22,.16)):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nd=nt.nodes; lk=nt.links; m['p']=[*dalam,*tengah,*tepi,rough,trans,sheen,sss]
    p=nd['Principled BSDF']; out=nd['Material Output']
    av=node(nt,'ShaderNodeAttribute',attribute_name='v'); as_=node(nt,'ShaderNodeAttribute',attribute_name='s'); au=node(nt,'ShaderNodeAttribute',attribute_name='u')
    r=node(nt,'ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.12; e[0].color=(*dalam,1); e[1].position=.955; e[1].color=(*tepi,1); x=e.new(.62); x.color=(*tengah,1); y=e.new(1.0); y.color=(*[c*.42 for c in tepi],1)
    lk.new(av.outputs['Fac'],r.inputs['Fac'])
    # urat memanjang
    cm=node(nt,'ShaderNodeCombineXYZ'); mu=node(nt,'ShaderNodeMath',operation='MULTIPLY'); mu.inputs[1].default_value=16; mv=node(nt,'ShaderNodeMath',operation='MULTIPLY'); mv.inputs[1].default_value=1.6; ms=node(nt,'ShaderNodeMath',operation='MULTIPLY'); ms.inputs[1].default_value=97
    lk.new(au.outputs['Fac'],mu.inputs[0]); lk.new(av.outputs['Fac'],mv.inputs[0]); lk.new(as_.outputs['Fac'],ms.inputs[0]); lk.new(mu.outputs[0],cm.inputs[0]); lk.new(mv.outputs[0],cm.inputs[1]); lk.new(ms.outputs[0],cm.inputs[2])
    n1=node(nt,'ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=1.4; n1.inputs['Detail'].default_value=5; lk.new(cm.outputs[0],n1.inputs['Vector'])
    geo=node(nt,'ShaderNodeTexCoord'); n2=node(nt,'ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=3.2; n2.inputs['Detail'].default_value=3; lk.new(geo.outputs['Object'],n2.inputs['Vector'])
    hs=node(nt,'ShaderNodeHueSaturation'); lk.new(r.outputs['Color'],hs.inputs['Color'])
    mr=node(nt,'ShaderNodeMapRange'); mr.inputs[1].default_value=.3; mr.inputs[2].default_value=.7; mr.inputs[3].default_value=.72; mr.inputs[4].default_value=1.28; lk.new(n2.outputs[0],mr.inputs[0])
    mr2=node(nt,'ShaderNodeMapRange'); mr2.inputs[1].default_value=.3; mr2.inputs[2].default_value=.7; mr2.inputs[3].default_value=.94; mr2.inputs[4].default_value=1.06; lk.new(n1.outputs[0],mr2.inputs[0])
    mm=node(nt,'ShaderNodeMath',operation='MULTIPLY'); lk.new(mr.outputs[0],mm.inputs[0]); lk.new(mr2.outputs[0],mm.inputs[1]); lk.new(mm.outputs[0],hs.inputs['Value'])
    lk.new(hs.outputs['Color'],p.inputs['Base Color'])
    p.inputs['Roughness'].default_value=rough; p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Radius'].default_value=rad; p.inputs['Subsurface Scale'].default_value=.09
    p.inputs['Sheen Weight'].default_value=sheen; p.inputs['Sheen Roughness'].default_value=.4; p.inputs['Sheen Tint'].default_value=(1,.62,.62,1); p.inputs['Specular IOR Level'].default_value=.42
    b=node(nt,'ShaderNodeBump'); b.inputs['Strength'].default_value=.16; b.inputs['Distance'].default_value=.012; lk.new(n1.outputs[0],b.inputs['Height']); lk.new(b.outputs[0],p.inputs['Normal'])
    t=node(nt,'ShaderNodeBsdfTranslucent'); lk.new(hs.outputs['Color'],t.inputs['Color']); lk.new(b.outputs[0],t.inputs['Normal'])
    mx=node(nt,'ShaderNodeMixShader'); mx.inputs[0].default_value=trans; lk.new(p.outputs[0],mx.inputs[1]); lk.new(t.outputs[0],mx.inputs[2]); lk.new(mx.outputs[0],out.inputs['Surface'])
    return m

def mat_polos(name,col,rough=.5,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=(*col,1); p.inputs['Roughness'].default_value=rough; m['p']=[*col,*col,*col,rough,0,0,0]
    for a,b in k.items(): p.inputs[a.replace('_',' ')].default_value=b
    return m

def obj(me,loc=(0,0,0),rot=None,scale=1,solid=0,sub=0,parent=None):
    o=bpy.data.objects.new(me.name,me); bpy.context.scene.collection.objects.link(o); o.location=loc
    if rot is not None: o.rotation_euler=rot if not isinstance(rot,Matrix) else rot.to_euler()
    o.scale=(scale,)*3 if not hasattr(scale,'__len__') else scale
    if sub: x=o.modifiers.new('s','SUBSURF'); x.levels=x.render_levels=sub
    if solid: x=o.modifiers.new('t','SOLIDIFY'); x.thickness=solid; x.offset=0
    if parent: o.parent=parent
    return o

def mulai(w,h,spp=64,exp=0.0):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
    sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=spp; sc.cycles.use_adaptive_sampling=True; sc.cycles.adaptive_threshold=.02
    sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=8; sc.cycles.transmission_bounces=4; sc.cycles.diffuse_bounces=4; sc.cycles.caustics_reflective=False; sc.cycles.caustics_refractive=False
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.film_transparent=True; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=exp
    sc.render.threads_mode='FIXED'; sc.render.threads=2; sc.render.use_persistent_data=True
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.05,.02,.025,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.5
    return sc

def lampu(loc,tuju,daya,ukuran,warna=(1,1,1),spread=180):
    d=bpy.data.lights.new('l','AREA'); d.energy=daya; d.size=ukuran; d.color=warna; d.spread=R(spread)
    o=bpy.data.objects.new('l',d); bpy.context.scene.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(tuju)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o

def kamera(loc,tuju,lensa=85,dof=None,f=2.8):
    c=bpy.data.cameras.new('c'); c.lens=lensa; o=bpy.data.objects.new('c',c); bpy.context.scene.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(tuju)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if dof: c.dof.use_dof=True; c.dof.focus_distance=dof; c.dof.aperture_fstop=f
    return o
def simpan(p): bpy.context.scene.render.filepath=p; bpy.ops.render.render(write_still=True)
BORDO=((.030,.0015,.004),(.135,.004,.014),(.235,.012,.028))
PIPI=((.50,.12,.11),(.72,.33,.30),(.86,.55,.50))
