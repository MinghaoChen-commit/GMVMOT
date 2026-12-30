# ChatGPT 6.3 native RGB pedestrian detections

This release contains the project's archived test predictions for WILDTRACK, MultiviewX and MvMHAT-13. The project uses **ChatGPT 6.3** as the experiment label. The archive does not record an independently verifiable model build. These are supplementary RGB-only detections. The shared YOLO11m DET1 input is distributed separately.

| Dataset | Scene keys | Scored camera frames | Scored boxes | Initialization boxes |
|---|---|---:|---:|---:|
| WILDTRACK | WT | 273 | 4,637 | 124 |
| MultiviewX | MX | 414 | 8,337 | 101 |
| MvMHAT-13 | mh01–mh13 | 30,251 | 196,641 | 0 |
| **Total** | **15 scenes** | **30,938** | **209,615** | **225** |

**Temporal resolution matters.** On MvMHAT-13, each consecutive group of 10 frames shares a single visual estimate. The last group is shortened at the end of each sequence. The archive has one record per image. For experiments requiring independent localization in every frame, exclude this grouped version. The estimates were recorded without linear interpolation or gap filling.

## Download and verify

Run in an empty directory with Python 3.8 or later. The reader and verifier use the standard library.

```sh
base=https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/chatgpt-6.3
for file in ChatGPT_6.3_RGB_test.zip SHA256SUMS; do
  curl -fLsS --retry 3 "$base/$file" -o "$file" || exit 1
done
sha256sum -c SHA256SUMS
python3 -m zipfile -e ChatGPT_6.3_RGB_test.zip native63
cd native63
python3 check_bundle.py
python3 export_csv.py > detections.csv
```

The expected final line is `PASS 209840 209615`. The first number includes initialization. CSV export defaults to scored frames. Use `--scene WT` to select a scene or `--include-init` to export the initialization boxes as well.

## Reading the predictions

- Each line in `detections/<scene>/c<camera>.jsonl` represents one scored camera frame with fields `frame`, `camera` and `xywh`. Cameras start at zero. Frames retain their original numbers. Each box stores the left edge, top edge, width and height in original image pixels. Coordinates are unclipped. The archive preserves box order, identical coordinates and empty lists.
- WILDTRACK uses frames 1805–1995 in steps of 5. MultiviewX uses frames 331–399 in steps of 1. The separate `initialization/` directory holds WILDTRACK frame 1800 and MultiviewX frame 330. All included MvMHAT frames are scored. The 13 scene keys map to source sequences 1–10 and 12–14. See `protocol.json` for sizes, camera counts and frame windows.
- These are anonymous person boxes without confidence scores. The release excludes images, ground-truth annotations, trajectories, identities and model weights. The CSV has one row per box. Read JSONL for explicit empty frames.

```python
from check_bundle import observations

for frame, scored, cameras in observations("MX", include_init=True):
    for camera, boxes in enumerate(cameras):
        print(frame, scored, camera, len(boxes))
```

## Method and limitations

The archived experiment used offline visual estimates from RGB contact sheets and selected enlarged views. Adjacent frames informed the estimates. Some positions and sizes were reused. MultiviewX used coarse horizontal and size bins. MvMHAT-13 used grouped estimates and visual aids for comparing movement. Occlusion, distant people and fast motion can produce large errors. No external detector, reference boxes or identity labels were supplied to generate these predictions. Earlier GT-input experiments on MultiviewX and MvMHAT-13 occurred in the same session, so those runs cannot be treated as independently blinded.

[metrics.csv](metrics.csv) contains the original aggregate detection measurements. Each rate is a percentage. Precision, recall and F1 use maximum-cardinality one-to-one matching at IoU ≥ 0.50 per camera frame, with counts pooled over each dataset. AP treats all predictions as tied, using scene, camera, frame and stored box order, greedy matching and a 101-point precision envelope. AP50:95 averages ten thresholds in steps of 0.05. Tied-order AP is sensitive to ordering and has limited comparability to confidence-ranked AP. The verifier checks file integrity, coverage and totals. It does not recompute accuracy against annotations.

## 中文说明

本包提供 WILDTRACK、MultiviewX 和 MvMHAT-13 的原生 RGB 行人检测框，共 30,938 张计分图像、209,615 个框。225 个初始化框单独存放。逐图 JSONL 保留原帧号、从 0 开始的机位编号、原图像素坐标及空帧。没有置信度或跟踪 ID。**MvMHAT-13 每 10 帧共用一组目测框，末组按实际长度截断，未逐帧独立定位。** 其他两套也参考了相邻画面。AP 按同分顺序计算，只作补充参考。下载后运行 `python3 check_bundle.py` 校验。
