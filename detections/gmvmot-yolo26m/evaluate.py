"""Evaluate the released GMVMOT IV.2 test detections, independent of any tracker."""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile
from io import BytesIO
import csv, json, argparse, time, sys
import numpy as np
from scipy.optimize import linear_sum_assignment
from numba import njit

THRESHOLDS = np.linspace(0.50, 0.95, 10)

@njit
def overlaps(a,b):
    # Half-open xywh in the original image, prediction rows first.
    out = np.zeros((len(a),len(b)))
    for i,(x,y,w,h) in enumerate(a):
        for j,(u,v,r,s) in enumerate(b):
            dw = min(x+w,u+r) - max(x,u)
            if dw <= 0:
                continue
            dh = min(y+h,v+s) - max(y,v)
            if dh > 0:
                intersection = dw*dh
                out[i,j] = intersection/(w*h+r*s-intersection)
    return out

@njit
def ranked_hits(sim):
    # Rows are already in decreasing confidence order. Each threshold
    # gets a fresh set of ground-truth matches. Tied IoUs prefer the last GT.
    n,m = sim.shape
    taken = np.zeros((m,10),np.bool_)
    hits = np.zeros((n,10),np.uint8)
    best = np.empty(10)
    ids = np.empty(10,np.int32)
    for i in range(n):
        for k in range(10):
            best[k] = THRESHOLDS[k]
            ids[k] = -1
        for j in range(m):
            x = sim[i,j]
            if x < 0.50:
                continue
            for k in range(10):
                if not taken[j,k] and x >= best[k]:
                    best[k] = x
                    ids[k] = j
        for k in range(10):
            if ids[k] >= 0:
                taken[ids[k],k] = True
                hits[i,k] = 1
    return hits

def match(iou):
    # Maximize the number of valid matches first, then the sum of IoUs.
    a,b = linear_sum_assignment(np.where(iou >= .5, iou+1, -1e6), maximize=True)
    return a[iou[a,b] >= .5]

def evaluate_frame(gt,p):
    valid = gt[gt[:,6]==0,2:6]
    ig = gt[(gt[:,6]==1)&(gt[:,4]>0)&(gt[:,5]>0),2:6]
    sim = overlaps(p[:,1:5],valid)
    keep = np.ones(len(p),bool)
    if len(ig) and len(p):
        # IV.2: valid detections take priority. Only predictions that do
        # not overlap any valid GT at .50 are eligible for ignore matching.
        free = np.flatnonzero(~(sim >= .5).any(1))
        keep[free[match(overlaps(p[free,1:5],ig))]] = False
        sim = sim[keep]
    return len(match(sim)),keep,ranked_hits(sim)

def ap101(hit,ngt):
    # Global precision envelope sampled at 101 equally spaced recalls.
    count = np.cumsum(hit,dtype=np.int64)
    prec = count/np.arange(1,len(hit)+1,dtype=np.float64)
    np.maximum.accumulate(prec[::-1],out=prec[::-1])
    at = np.searchsorted(count,(np.arange(101)*ngt+99)//100)
    return prec[at[at<len(prec)]].sum()/101

def score(directory,reference):
    start=time.monotonic()
    with (directory/'cameras.csv').open(encoding='utf-8-sig',newline='') as f:
        rows = sorted((r for r in csv.DictReader(f) if r['split']=='test'),
                      key=lambda r:(r['uid'],r['camera']))
    assert len(set((r['uid'],r['camera']) for r in rows))==len(rows)==2688
    n=sum(int(r['detections']) for r in rows)
    assert n==19171733
    all_scores=np.empty(n)
    all_hits=np.empty((n,10),np.uint8)
    gt_n=tp=offset=nframes=nempty=0
    with ZipFile(directory/'GMVMOT_v1.0_DET1_test.zip') as detzip:
        for idx,r in enumerate(rows,1):
            raw=detzip.read(r['member'])
            assert sha256(raw).hexdigest()==r['sha256']
            pred=np.load(BytesIO(raw),allow_pickle=False)
            gt=reference(r)
            frames=int(r['frames'])
            assert pred.shape==(int(r['detections']),6)
            assert gt.shape[1]==7 and np.isin(gt[:,6],[0,1]).all()
            assert np.isfinite(gt).all() and np.isfinite(pred).all()
            assert np.all(pred[:,3:5]>0) and np.all(pred[:,5]>=.25)
            for a in (gt,pred):
                assert np.all((a[:,0]>=1)&(a[:,0]<=frames)&(a[:,0]%1==0))
            if not np.all(gt[1:,0]>=gt[:-1,0]):
                gt=gt[np.argsort(gt[:,0],kind='stable')]
            pred=pred[np.lexsort((-pred[:,5],pred[:,0]))]
            t=np.arange(1,frames+2)
            g=np.searchsorted(gt[:,0],t)
            q=np.searchsorted(pred[:,0],t)
            assert max(np.diff(q))<=300
            assert sum(np.diff(q)==0)==int(r['empty_frames'])
            gt_n+=int(np.count_nonzero(gt[:,6]==0))
            nframes+=frames
            nempty+=int(r['empty_frames'])
            for i in range(frames):
                if q[i]==q[i+1]:
                    continue
                pp=pred[q[i]:q[i+1]]
                count,keep,hits=evaluate_frame(gt[g[i]:g[i+1]],pp)
                tp+=count
                end=offset+len(hits)
                all_scores[offset:end]=pp[keep,5]
                all_hits[offset:end]=hits
                offset=end
            if idx%240==0 or idx==len(rows):
                print(idx,nframes,offset,tp,round(time.monotonic()-start,1),file=sys.stderr,flush=True)
    assert gt_n==19132270 and nframes==653220 and nempty==8973
    order=np.argsort(-all_scores[:offset],kind='stable')
    aps=[100*ap101(all_hits[order,k],gt_n) for k in range(10)]
    return dict(images=nframes,gt=gt_n,raw=n,ignored=n-offset,det=offset,empty=nempty,
                tp50=tp,fp50=offset-tp,fn50=gt_n-tp,precision50_pct=100*tp/offset,
                recall50_pct=100*tp/gt_n,f1_50_pct=200*tp/(offset+gt_n),
                ap50_pct=aps[0],ap75_pct=aps[5],ap50_95_pct=float(np.mean(aps)),ap_by_iou_pct=aps)

if __name__=='__main__':
    import pandas as pd
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('detections',type=Path,help='05_detections folder')
    parser.add_argument('annotations',type=Path,help='GMVMOT_v1.0_boxes.zip')
    args=parser.parse_args()
    if not __debug__:
        parser.error('Run without -O so the data checks are enabled.')
    for archive,digest in [
        (args.annotations,'1f56b9fb7b7ee436f5791a9b319f4d4fb4e6d3142352a1f6ed0211325c356141'),
        (args.detections/'GMVMOT_v1.0_DET1_test.zip','58da70023e68cd567c8f1f47921bef14014cf765051182cb88f4732cf26d912a')
    ]:
        h=sha256()
        with archive.open('rb') as f:
            for chunk in iter(lambda: f.read(4<<20),b''):
                h.update(chunk)
        if h.hexdigest()!=digest:
            parser.error('Unexpected archive: '+str(archive))
    with ZipFile(args.annotations) as labels:
        def read_labels(r):
            name="labels/{uid}/{camera}/MOT_2D.csv".format(**r)
            columns=['frame','id','x','y','w','h','ignore']
            with labels.open(name) as f:
                arr=pd.read_csv(f,usecols=columns)[columns].to_numpy(float)
            lo,hi=int(r['source_start']),int(r['source_end'])
            arr=arr[(arr[:,0]>=lo)&(arr[:,0]<=hi)].copy()
            arr[:,0]-=lo-1
            return arr
        print(json.dumps(score(args.detections,read_labels),indent=2))
