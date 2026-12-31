# YOLO26m test detections

WILDTRACK, MultiviewX and MvMHAT-13 each use a **separate person detector** initialized from the official COCO YOLO26m weights. Each model was fine-tuned for 15 epochs on the Table II training split with seed 42. The validation split selected the checkpoint. The weights used for the GMVMOT dataset are separate.

| Dataset | Keys | Scored camera frames | Scored boxes | Initialization boxes |
| --- | --- | ---: | ---: | ---: |
| WILDTRACK | WT | 273 | 5,904 | 115 |
| MultiviewX | MX | 414 | 12,440 | 170 |
| MvMHAT-13 | mh01–mh13 | 30,251 | 187,262 | 0 |

## Download and verify on Linux

```sh
base=https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/yolo26m
for file in YOLO26m_test.zip SHA256SUMS; do
  curl -fsSL --retry 3 "$base/$file" -o "$file" || exit 1
done
sha256sum -c SHA256SUMS && python3 -m zipfile -e YOLO26m_test.zip yolo26m
cd yolo26m
python3 check_bundle.py
python3 export_csv.py > detections.csv
python3 export_csv.py --scene WT --include-init > wildtrack_tracking.csv
```

The verification script prints `PASS 205891 205606`. The first count includes initialization. CSV export defaults to scored frames. Both scripts use only Python 3's standard library.

## Data layout

- Each row in `inputs/<scene>/boxes.json` is `[x, y, width, height, -1, camera]` in original image pixels. The origin is the top left. Cameras start at 0. Pair it with the same frame and row of `scores.json` before reordering. The anonymous ID placeholder is −1.
- WILDTRACK initializes at 1800 and scores 1805 through 1995 every five frames. MultiviewX initializes at 330 and scores 331 through 399. MvMHAT-13 uses source sequences 1–10 and 12–14. All included MvMHAT frames are scored. Reset the tracker between sequences. Read the JSON for frames without observations.
- `protocol.json` lists the test ranges, camera counts, image sizes, model hashes and detector settings. The archive excludes images, weights, GT boxes and identity labels.

## Metrics

[metrics.csv](metrics.csv) reports test results for the saved predictions. YOLO26m uses its end-to-end head with image size 960, a 0.25 confidence cutoff and a maximum of 300 detections per image. Corners are rounded to integer pixels before conversion to XYWH. Empty boxes are discarded. TP, FP and FN use per-camera-frame Hungarian matching at IoU ≥ 0.50. Precision, recall and F1 pool counts across the dataset. AP uses COCO bounding-box matching and 101 recall points on predictions retained at the cutoff. Rates are percentages. Comparisons with the shared YOLO11m baseline reflect both architecture and training differences.

## 中文说明

三个数据集分别微调 YOLO26m，各训练 15 轮，使用验证集选出的权重。测试框与原始置信度按帧号和行号一一对应。默认导出计分帧，跟踪时可加 `--include-init` 保留初始化帧。GMVMOT 数据集使用另一套单独训练的 YOLO26m 权重。
