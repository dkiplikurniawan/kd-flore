# Ekspor bunga untuk browser: satu sektor 120 derajat + bagian tengah, lengkap dengan
# hasil hitungan cahaya (precomputed radiance transfer, harmonik bola orde 2) untuk dua sisi kelopak.
import os; os.environ['EKSPOR']='1'
from putar import *
from mathutils.bvhtree import BVHTree
import gzip,json,struct
ARAH=288; g=np.arange(ARAH)+.5; cz=1-2*g/ARAH; ph=math.pi*(1+5**.5)*g; W=np.stack([np.sqrt(1-cz*cz)*np.cos(ph),np.sqrt(1-cz*cz)*np.sin(ph),cz],-1)
def Y(d):
    x,y,z=d[...,0],d[...,1],d[...,2]; return np.stack([.282095+0*x,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)],-1)
YW=Y(W)
def ambil(nama):
    sc,ind=siapkan(nama,100,120,1); ind.rotation_euler=(0,0,0)
    for o in list(bpy.data.objects):
        if o.type=='CURVE': # jadikan mesh
            o.data.bevel_resolution=0; o['g']=o.get('g','s')
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); bag=[]; mats=[]
    for o in bpy.data.objects:
        if o.type not in('MESH','CURVE'): continue
        q=o; grup=None
        while q is not None and grup is None: grup=q.get('g'); q=q.parent
        for m in [m for m in o.modifiers]: o.modifiers.remove(m)
    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
    for o in bpy.data.objects:
        if o.type not in('MESH','CURVE'): continue
        q=o; grup=None
        while q is not None and grup is None: grup=q.get('g'); q=q.parent
        e=o.evaluated_get(dg); me=e.to_mesh(); n=len(me.vertices); co=np.empty(n*3); me.vertices.foreach_get('co',co); no=np.empty(n*3); me.vertices.foreach_get('normal',no)
        M=np.array(o.matrix_world); co=co.reshape(-1,3)@M[:3,:3].T+M[:3,3]; no=no.reshape(-1,3)@np.linalg.inv(M[:3,:3]); no/=np.linalg.norm(no,axis=1)[:,None]+1e-9
        me.calc_loop_triangles(); t=np.empty(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('vertices',t)
        A=[]
        for k in 'uvs':
            a=np.zeros(n)
            if k in me.attributes: me.attributes[k].data.foreach_get('value',a)
            A.append(a)
        mt=o.data.materials[0]
        if mt.name not in [m.name for m in mats]: mats.append(mt)
        pid=[m.name for m in mats].index(mt.name); bag.append((grup or 's',co,no,t.reshape(-1,3),np.stack(A,-1),np.full(n,pid))); e.to_mesh_clear()
    out={}
    for gr in 'sp':
        B=[b for b in bag if b[0]==gr]; o=0; T=[]
        for b in B: T.append(b[3]+o); o+=len(b[1])
        if B: out[gr]=[np.concatenate([b[i] for b in B]) for i in (1,2)]+[np.concatenate(T)]+[np.concatenate([b[i] for b in B]) for i in (4,5)]
    return out,[(m.name,list(m['p'])) for m in mats]
def panggang(out,mats):
    V=[];N=[];F=[];o=0;asal=[]
    S=out['s']; nS=len(S[0])
    for k in range(3): V.append(putarZ(S[0][None],k*T3)[0]); N.append(putarZ(S[1][None],k*T3)[0]); F.append(S[2]+o); asal.append(np.arange(nS)); o+=nS
    P=out.get('p')
    if P: V.append(P[0]); N.append(P[1]); F.append(P[2]+o); asal.append(np.arange(len(P[0]))+nS)
    V=np.concatenate(V);N=np.concatenate(N);F=np.concatenate(F);asal=np.concatenate(asal); bvh=BVHTree.FromPolygons(V.tolist(),F.tolist(),all_triangles=True)
    FN=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); VN=N[F].mean(1)
    pos=np.concatenate([S[0]]+([P[0]] if P else [])); nor=np.concatenate([S[1]]+([P[1]] if P else [])); pid=np.concatenate([S[4]]+([P[4]] if P else [])); n=len(pos)
    hit=np.full((n,ARAH),-1,np.int32); D=[Vector(w) for w in W]; nd=nor@W.T; eps=.012; t=time.time(); rc=bvh.ray_cast
    for i in range(n):
        a=Vector(pos[i]+nor[i]*eps); b=Vector(pos[i]-nor[i]*eps); q=nd[i]; h=hit[i]
        for j in range(ARAH):
            r=rc(a if q[j]>0 else b,D[j],9.0)[2]
            if r is not None: h[j]=r
    dw=4*math.pi/ARAH; vis=(hit<0); cf=np.maximum(nd,0)*vis*dw/math.pi; cb=np.maximum(-nd,0)*vis*dw/math.pi; TF=cf@YW; TB=cb@YW
    # pantulan antar kelopak, hanya terang rata-rata
    tri=asal[F]; DCf=TF[:,0]/.282095; DCb=TB[:,0]/.282095; alb=np.array([max(m[1][3:6]) for m in mats])**.8; alb=np.clip(alb*1.15,.06,.82); f0,b0=DCf.copy(),DCb.copy(); If=np.zeros(n);Ib=np.zeros(n)
    hh=np.where(hit<0,0,hit); dep=((VN[hh]*W[None]).sum(-1)<0)
    for _ in range(3):
        bf=((f0+If)[tri]).mean(1); bb=((b0+Ib)[tri]).mean(1); ta=np.array([.75*f+.25*b for f,b in ((bf,bb),(bb,bf))]); al=alb[pid[tri[:,0]]]
        rad=np.where(dep,ta[0][hh],ta[1][hh])*al[hh]*(~vis); If=(np.maximum(nd,0)*rad).sum(1)*dw/math.pi; Ib=(np.maximum(-nd,0)*rad).sum(1)*dw/math.pi
    print('  panggang',n,'titik',round(time.time()-t,1),'dtk'); return np.concatenate([TF,If[:,None]],1),np.concatenate([TB,Ib[:,None]],1),nS
def tulis(nama,berkas):
    out,mats=ambil(nama); TF,TB,nS=panggang(out,mats); G=[out['s']]+([out['p']] if 'p' in out else []); pos=np.concatenate([x[0] for x in G]); nor=np.concatenate([x[1] for x in G]); at=np.concatenate([x[3] for x in G]); pid=np.concatenate([x[4] for x in G]); idx=np.concatenate([G[0][2]]+([G[1][2]+nS] if len(G)>1 else [])); n=len(pos); iS=len(G[0][2])*3
    lo,hi=pos.min(0),pos.max(0); q=np.round((pos-lo)/(hi-lo)*65535).astype('<u2'); nn=np.round(nor*127).astype('i1'); uv=np.stack([np.round((at[:,0]*.5+.5)*255),np.round(np.clip(at[:,1],0,1.0)*255),np.round(np.clip(at[:,2],0,1)*255),pid],-1).astype('u1')
    sk=np.abs(np.concatenate([TF,TB])).max(0)+1e-6; tf=np.round(TF/sk*127).astype('i1'); tb=np.round(TB/sk*127).astype('i1')
    # susun per komponen dan simpan selisihnya supaya gzip bekerja baik
    def beda(a): b=a.astype(np.int64); d_=np.diff(b,axis=0,prepend=0*b[:1]); return d_
    H={'n':n,'iS':iS,'i':idx.size,'lo':[round(float(x),5) for x in lo],'hi':[round(float(x),5) for x in hi],'sk':[round(float(x),5) for x in sk],'bahan':[[m[0],[round(float(x),4) for x in m[1]]] for m in mats]}
    h=json.dumps(H,separators=(',',':')).encode(); ix=idx.reshape(-1).astype(np.int64); di=np.diff(ix,prepend=0); zz=np.where(di>=0,di*2,-di*2-1).astype('<u4')
    isi=b''.join([struct.pack('<I',len(h)),h,b' '*((-len(h))%4),beda(q).astype('<u2').T.tobytes(),beda(nn).astype('i1').T.tobytes(),beda(uv).astype('u1').T.tobytes(),beda(tf).astype('i1').T.tobytes(),beda(tb).astype('i1').T.tobytes(),b'\0'*((-(n*(6+3+4+20)))%4),zz.view('u1').reshape(-1,4).T.tobytes()])
    open(berkas,'wb').write(gzip.compress(isi,9)); print(nama,n,'titik',idx.shape[0],'segitiga',len(isi)//1024,'KB ->',os.path.getsize(berkas)//1024,'KB',[m[0] for m in mats])
if __name__=='__main__':
    os.makedirs('web',exist_ok=True)
    for x in sys.argv[1:]: tulis(x,f'web/{x}.bin')
