# Kelopak, daun, dan mawar kecil yang melayang. Satu gambar per benda.
from adegan import *
px,spp,outd=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; import os; os.makedirs(outd,exist_ok=True)
def satu(nama,buat,k=1.0):
    sc=mulai(px,px,spp,.2); buat(); lampu((-3,-4,4),(0,0,0),105,1.4,(1,.90,.80)); lampu((4,2,3),(0,0,0),190,1,(1,.60,.50)); lampu((-3,4,-1),(0,0,0),120,1,(1,.66,.72)); kamera((0,-9,0),(0,0,0),85/k); simpan(f'{outd}/{nama}.png')
def pl(s,warna,rot,seed):
    def f():
        m=mat_kelopak('m',*(BORDO if warna=='b' else PIPI),sss=.3,trans=.28); me=gabung('p',[kelopak(s,0,random.Random(seed),dasar=.07,nu=40,nv=40)],m); co=np.array([v.co for v in me.vertices]); c=(co.max(0)+co.min(0))/2; [setattr(v,'co',Vector(np.array(v.co)-c)) for v in me.vertices]; obj(me,(0,0,0),Euler([R(a) for a in rot]),1.35,solid=.010)
    return f
t=time.time()
satu('kelopak-1',pl(.80,'b',(35,20,70),11)); satu('kelopak-2',pl(.72,'b',(-40,35,160),5)); satu('kelopak-3',pl(.85,'b',(80,-30,250),21)); satu('kelopak-4',pl(.78,'p',(20,-40,110),8)); satu('kelopak-5',pl(.70,'p',(110,15,30),14))
def dn():
    D1=mat_kelopak('euca',(.05,.085,.06),(.095,.15,.115),(.14,.19,.15),sss=.1,rough=.5,trans=.15,sheen=.15,rad=(.3,.6,.2)); obj(daun('d',D1,1.9,.62,.5,.2,nu=21,nv=30,runcing=.5),(-.55,0,-.65),Euler((R(58),R(48),R(18))),1,solid=.012,sub=1)
satu('daun',dn)
def mw():
    obj(mawar('m',mat_kelopak('m',*PIPI,sss=.35,trans=.28),33,N=46,buka=.9),(0,0,-.25),Euler((R(58),R(20),0)),.86,solid=.008)
satu('mawar',mw)
print('waktu',time.time()-t)
