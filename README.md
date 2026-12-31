# GMVMOT

General Multi-View Multi-Object Tracking

[Project page](https://minghaochen-commit.github.io/GMVMOT/) · [Tracking results](results/README.md) · [Box metrics (CSV)](detections/box-metrics.csv) · [Fish head metrics (CSV)](detections/3dzef-sam3-seed42/metrics.csv)

## Shared detections

| Detector | Test data | Predictions |
|---|---|---|
| [Pretrained YOLO11m](detections/yolo11m/) | WILDTRACK, MultiviewX, MvMHAT-13 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/yolo11m/YOLO11m_DET1_test.zip) |
| [ChatGPT 6.3](detections/chatgpt-6.3/) | WILDTRACK, MultiviewX, MvMHAT-13 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/chatgpt-6.3/ChatGPT_6.3_RGB_test.zip) |
| [Fine-tuned YOLO26m · Person](detections/yolo26m/) | WILDTRACK, MultiviewX, MvMHAT-13 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/yolo26m/YOLO26m_test.zip) |
| [Fine-tuned SAM3](detections/3dzef-sam3-seed42/) | 3D-ZeF, sequences 05–08 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/3dzef-sam3-seed42/3DZeF_SAM3_results_20261231_010641.zip) |
| [Fine-tuned YOLO26m · Object](detections/gmvmot-yolo26m/) | GMVMOT, 448 sequences | [Test ZIP](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/resolve/6241368749e2d9c285ad952df3f43850a3ba4f3d/05_detections/GMVMOT_v1.0_DET1_test.zip) · [All splits](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/tree/main/05_detections) |

YOLO26m was fine-tuned separately for each pedestrian dataset. The combined ZIP includes the MultiviewX predictions. GMVMOT uses one model trained across all 67 scene categories.

## Pedestrian detection

All scores are percentages. Precision, recall and F1 use one-to-one box matching at IoU ≥ 0.50 in each camera frame. Counts are pooled within each dataset. AP50–95 averages ten IoU thresholds from 0.50 to 0.95.

### WILDTRACK

| Detector | Precision | Recall | F1 | AP50 | AP75 | AP50–95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Pretrained YOLO11m | 51.75 | 63.43 | 57.00 | 48.45 | 6.83 | 17.86 |
| ChatGPT 6.3 | 60.62 | 55.36 | 57.87 | 36.67 | 6.41 | 14.01 |
| Fine-tuned YOLO26m | 73.48 | 85.43 | 79.00 | 78.31 | 50.53 | 47.54 |

### MultiviewX

| Detector | Precision | Recall | F1 | AP50 | AP75 | AP50–95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Pretrained YOLO11m | 68.32 | 65.51 | 66.88 | 55.82 | 18.85 | 25.59 |
| ChatGPT 6.3 | 29.21 | 18.51 | 22.66 | 6.15 | 0.20 | 1.56 |
| Fine-tuned YOLO26m | 91.35 | 86.38 | 88.80 | 85.54 | 81.04 | 70.90 |

### MvMHAT-13

| Detector | Precision | Recall | F1 | AP50 | AP75 | AP50–95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Pretrained YOLO11m | 79.74 | 85.26 | 82.41 | 80.99 | 42.00 | 46.04 |
| ChatGPT 6.3 | 46.91 | 50.47 | 48.62 | 25.93 | 2.17 | 7.26 |
| Fine-tuned YOLO26m | 90.69 | 92.90 | 91.78 | 90.74 | 73.66 | 67.19 |

**ChatGPT 6.3** is the project label for offline RGB estimates. The boxes have no confidence scores. Their AP depends on the stored order and has limited comparability to confidence-ranked AP. On MvMHAT-13, each group of up to ten consecutive frames shares one estimate. See the [evaluation notes](detections/chatgpt-6.3/#method-and-limitations).

## 3D-ZeF · SAM3

Two views, 7,200 camera frames. A match requires a predicted fish head within 20 pixels of a reference point in the same image. Precision, recall and F1 are percentages. The last row pools counts across both views and all four sequences.

| Sequence | GT heads | Predictions | Matches | Precision | Recall | F1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 05 | 1,800 | 396 | 308 | 77.78 | 17.11 | 28.05 |
| 06 | 3,312 | 2,557 | 1,750 | 68.44 | 52.84 | 59.64 |
| 07 | 7,326 | 8,664 | 4,456 | 51.43 | 60.82 | 55.73 |
| 08 | 14,735 | 18,833 | 9,238 | 49.05 | 62.69 | 55.04 |
| 05–08 | 27,173 | 30,450 | 15,752 | 51.73 | 57.97 | 54.67 |

[Top and front views](detections/3dzef-sam3-seed42/#detection-performance) · [Per-sequence and per-view CSV](detections/3dzef-sam3-seed42/metrics.csv)

## GMVMOT · YOLO26m

The IV.2 test split covers 653,220 camera frames from 448 six-view sequences. The percentages below use the saved boxes before tracking. Precision, recall and F1 use IoU ≥ 0.50.

| Detector | Precision | Recall | F1 | AP50 | AP75 | AP50–95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Fine-tuned YOLO26m | 94.08 | 94.27 | 94.17 | 93.76 | 83.85 | 76.04 |

[Evaluation protocol and reproduction](detections/gmvmot-yolo26m/) · [Test metrics (CSV)](detections/box-metrics.csv)
