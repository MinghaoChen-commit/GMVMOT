# MultiviewX · YOLO26m test detections

[Download the complete ZIP](MultiviewX_YOLO26m_test.zip) · [Scored detections](detections.csv) · [Initialization only](initialization.csv) · [Metrics](metrics.csv)

This standalone release contains the MultiviewX person detections for the project's Table II test window. It covers six cameras at 1920 × 1080. The detector was initialized from COCO and fine-tuned on 1,584 training images for 15 epochs with seed 42. The validation split (396 images) selected epoch 15. The model used for GMVMOT is separate.

| Split | Original frame numbers | Camera frames | Detections |
| --- | --- | ---: | ---: |
| Scored test | 331–399 | 414 | 12440 |
| Tracking initialization | 330 | 6 | 170 |

| Precision | Recall | F1 | AP50 | AP75 | AP50–95 | TP | FP | FN |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 91.35% | 86.38% | 88.80% | 85.54% | 81.04% | 70.90% | 11364 | 1076 | 1792 |

## Download and verify

```sh
base=https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/multiviewx-yolo26m
curl -fsSL "$base/MultiviewX_YOLO26m_test.zip" -o MultiviewX_YOLO26m_test.zip
unzip -d mx26 MultiviewX_YOLO26m_test.zip
cd mx26 && sha256sum -c SHA256SUMS
```

## Reading the files

- Use `detections.csv` for scored frames. Process `initialization.csv` first when a tracker needs the initialization step. Camera indices 0–5 map to C1–C6. Each box uses the top-left pixel coordinates and the width and height of the original image box. An empty `source_sequence` is expected for MX.
- The ZIP includes `boxes.json`, `scores.json` and `protocol.json`. Pair each frame's ordered rows with the corresponding score entries before sorting. Box rows use `[x, y, width, height, -1, camera]`. The value −1 denotes an anonymous input. Empty frames are retained.
- Inference used CPU FP32, input size 960, confidence ≥ 0.25, at most 300 boxes per image and the native YOLO26m end-to-end head. Corners are rounded to integer pixels. TP, FP and FN use one-to-one Hungarian matching at IoU ≥ 0.50 for each camera frame. AP follows COCO bbox evaluation on the retained detections.
- The SHA-256 of the selected weights is `c1cf910ff6fe001cf5733c7ed3b57aa2c13c75a1ad79b23e78c6003b8c6479b6`. The package excludes model weights, images, GT boxes and person identities.

## 中文说明

本包只含 MultiviewX 单独微调的 YOLO26m 检测结果。6 个机位均使用原始帧号，机位编号从 0 开始。第 330 帧仅供跟踪初始化，第 331 至 399 帧用于计分。读取 JSON 时按相同帧号、相同行号配对检测框与置信度。
