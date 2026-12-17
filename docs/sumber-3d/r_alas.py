from adegan import *
w,h,spp,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
sc=mulai(w,h,spp,.15); ind,ob=buket_induk(sc,0)
for o in ob: o.visible_camera=False
alas(); jatuh(); lampu((.3,-.6,9),(0,0,-2.7),520,1.1,(1,.80,.72)); lampu((6.5,4,1.2),(0,0,-2.9),620,1.3,(1,.52,.46)); lampu((-7,2.5,1.5),(0,0,-2.9),420,1.6,(1,.62,.66)); lampu((-3,-9,.8),(0,0,-3.2),210,2.6,(1,.74,.70)); kamera((0,-15.5,4.2),(0,0,-2.9),85)
t=time.time(); simpan(out); print('waktu',time.time()-t)
