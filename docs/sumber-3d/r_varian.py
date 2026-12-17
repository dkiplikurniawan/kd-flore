# Buket yang sama dengan warna kertas atau bunga lain, untuk bagian empat langkah.
from adegan import *
V={ # kertas luar, kertas tengah, kertas dalam, pita, [mawar utama, mawar gelap, mawar muda]
 'kertas-krem':((.66,.50,.40),(.50,.34,.26),(.80,.70,.62),(.22,.008,.026),None),
 'kertas-sage':((.135,.185,.115),(.040,.062,.040),(.62,.60,.50),(.74,.62,.50),None),
 'bunga-muda':((.62,.30,.29),(.36,.13,.14),(.80,.62,.58),(.22,.008,.026),[((.46,.12,.11),(.74,.34,.31),(.88,.58,.53)),((.36,.06,.07),(.60,.19,.19),(.78,.40,.37)),((.70,.52,.40),(.86,.74,.64),(.92,.85,.79))]),
 'bunga-putih':((.135,.185,.115),(.040,.062,.040),(.62,.60,.50),(.74,.62,.50),[((.62,.56,.36),(.84,.77,.66),(.92,.88,.81)),((.50,.50,.26),(.76,.72,.52),(.88,.84,.70)),((.66,.40,.32),(.86,.62,.54),(.92,.78,.72))])}
w,h,spp=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
for nm in sys.argv[4:]:
    a,b,c,p,fl=V[nm]; sc=mulai(w,h,spp,.3); buket_induk(sc); cahaya(); kamera((0,-15.5,4.2),(.12,0,.72),76); M=bpy.data.materials
    for k,col in (('kbordo',a),('khitam',b),('kpipi',c),('satin',p)):
        for n in M[k].node_tree.nodes:
            if n.bl_idname=='ShaderNodeBsdfPrincipled': n.inputs['Base Color'].default_value=(*col,1)
            if n.bl_idname=='ShaderNodeBsdfTranslucent': n.inputs['Color'].default_value=(*col,1)
    if fl:
        for k,(d,t,e) in zip(('bordo','gelap','pipi'),fl):
            r=[n for n in M[k].node_tree.nodes if n.bl_idname=='ShaderNodeValToRGB'][0].color_ramp.elements
            for el,cc in zip(r,(d,t,e,[x*.8 for x in e])): el.color=(*cc,1)
    t=time.time(); simpan(f'jadi/{nm}.png'); print('selesai',nm,round(time.time()-t),flush=True)
