from adegan import *
w,h,spp,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
sc=mulai(w,h,spp,.3); buket_induk(sc); cahaya(); kamera((0,-15.5,4.2),(.12,0,.72),76)
t=time.time(); simpan(out); print('waktu',time.time()-t)
