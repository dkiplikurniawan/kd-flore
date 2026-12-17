from buket import *
import time,sys
CAM=((0,-15.5,4.2),(0,0,.35))
def cahaya():
    lampu((-5,-5,7.5),(0,0,1.6),1250,2.2,(1,.90,.80)); lampu((6,2.5,5),(0,0,1.6),2000,1.3,(1,.60,.50)); lampu((-6,4,3),(0,0,1.4),1400,1.5,(1,.66,.72)); lampu((2,-7,0),(0,0,.6),90,3,(1,.72,.70))
def buket_induk(sc,detail=1.0):
    ind=bpy.data.objects.new('induk',None); sc.collection.objects.link(ind); o=rangkai(ind,detail); ind.rotation_euler=(R(30),R(14),R(-8)); return ind,o
def batu():
    m=mat_polos('batu',(.030,.012,.015),.62); nt=m.node_tree; lk=nt.links; p=nt.nodes['Principled BSDF']; tc=node(nt,'ShaderNodeTexCoord')
    a=node(nt,'ShaderNodeTexNoise'); a.inputs['Scale'].default_value=1.6; a.inputs['Detail'].default_value=12; a.inputs['Roughness'].default_value=.68; lk.new(tc.outputs['Object'],a.inputs['Vector'])
    v=node(nt,'ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=26; lk.new(tc.outputs['Object'],v.inputs['Vector'])
    f=node(nt,'ShaderNodeTexNoise'); f.inputs['Scale'].default_value=60; f.inputs['Detail'].default_value=6; lk.new(tc.outputs['Object'],f.inputs['Vector'])
    r=node(nt,'ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.32; e[0].color=(.006,.0025,.003,1); e[1].position=.74; e[1].color=(.050,.021,.023,1); lk.new(a.outputs[0],r.inputs['Fac']); lk.new(r.outputs['Color'],p.inputs['Base Color'])
    mr=node(nt,'ShaderNodeMapRange'); mr.inputs[3].default_value=.38; mr.inputs[4].default_value=.78; lk.new(a.outputs[0],mr.inputs[0]); lk.new(mr.outputs[0],p.inputs['Roughness'])
    b=node(nt,'ShaderNodeBump'); b.inputs['Strength'].default_value=.55; b.inputs['Distance'].default_value=.09; lk.new(a.outputs[0],b.inputs['Height'])
    c=node(nt,'ShaderNodeBump'); c.inputs['Strength'].default_value=.30; c.inputs['Distance'].default_value=.02; lk.new(f.outputs[0],c.inputs['Height']); lk.new(b.outputs[0],c.inputs['Normal']); lk.new(c.outputs[0],p.inputs['Normal']); return m
def alas(z=-2.75,rad=3.15,t=1.15):
    # profil diputar: tepi tumpul dan alur melingkar di atas
    pr=[(0,0),(1.9,0),(2.28,0),(2.32,-.035),(2.40,-.035),(2.44,0),(2.9,0),(3.06,-.02),(3.13,-.07),(3.15,-.15),(3.16,-.6),(3.12,-1.02),(3.05,-1.13),(2.9,-1.16),(0,-1.16)]
    d=[]
    for (a,b),(c,e) in zip(pr,pr[1:]):
        n=10
        for i in range(n): d.append((a+(c-a)*i/n,b+(e-b)*i/n))
    d.append(pr[-1]); d=np.array(d); th=np.linspace(0,2*np.pi,240)[None,:]; rr=d[:,0:1]*rad/3.15; zz=d[:,1:2]*t/1.16
    rng=np.random.default_rng(4); w=sum(np.sin(th*k+rng.uniform(0,6))*a for k,a in ((2,.010),(5,.007),(9,.006),(17,.004),(31,.003)))*np.where(rr>2.95,1,0)
    P=np.stack([(rr+w)*np.cos(th),(rr+w)*np.sin(th),np.broadcast_to(zz,(len(d),240))],-1); return obj(gabung('alas',[(P,{})],batu()),(0,0,z))
def jatuh(z=-2.75,n=11,benih=2):
    rng=random.Random(benih); B=mat_kelopak('jb',*BORDO); K=mat_kelopak('jk',*PIPI,sss=.35,trans=.28)
    for i in range(n):
        s=rng.uniform(.5,.85); me=gabung('p',[kelopak(s,0,random.Random(i+benih*9),dasar=.07)],B if i%3 else K); th=rng.uniform(0,6.28); r=rng.uniform(.9,2.75)
        k=rng.uniform(.26,.36); obj(me,(r*math.cos(th),r*math.sin(th)*.95,z+.16*k),Euler((R(rng.uniform(62,100)),R(rng.uniform(-12,12)),rng.uniform(0,6.28))),k,solid=.012)
