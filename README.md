# GMVMOT

General Multi-View Multi-Object Tracking

[Project page](https://minghaochen-commit.github.io/GMVMOT/) · [Tables II–IV · 2D and 3D tracking](results/README.md) · [GMVMOT test results](results/gmvmot.md)

## GMVMOT · Ours with pretrained YOLO11m

[Table IV](results/README.md#table-iv--multi-view-multi-object-tracking-performance-on-gmvmot) · [Test tracks](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-ours-yolo11m-seed42/GMVMOT_pretrained_YOLO11m_Ours_42_test.zip) · [Validation tracks](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-ours-yolo11m-seed42/GMVMOT_pretrained_YOLO11m_Ours_42_val.zip) · [Metrics and file format](results/gmvmot-ours-yolo11m/)

Both full models use the same YOLO11m detections (box F1 41.96%) and tracking seed 42. The table reports IV.2 test results across all 448 sequences. IDSW counts identity switches. All other scores are percentages.

| Method | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | GIDF1 ↑ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ours (2D) | 32.69 | 34.75 | 20.19 | 244,298 | 13.52 | 21.81 |
| Ours (3D) | 31.11 | 35.22 | 17.42 | 285,316 | 21.39 | 25.07 |

## Shared detections

| Detector | Test data | Predictions |
|---|---|---|
| [ChatGPT 6.3](detections/chatgpt-6.3/) | WILDTRACK, MultiviewX, MvMHAT-13 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/chatgpt-6.3/ChatGPT_6.3_RGB_test.zip) |
| [Pretrained YOLO11m](detections/yolo11m/) | WILDTRACK, MultiviewX, MvMHAT-13 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/yolo11m/YOLO11m_DET1_test.zip) |
| [Fine-tuned YOLO26m · Person](detections/yolo26m/) | WILDTRACK, MultiviewX, MvMHAT-13 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/yolo26m/YOLO26m_test.zip) |
| [Fine-tuned SAM3](detections/3dzef-sam3-seed42/) | 3D-ZeF, sequences 05–08 | [ZIP](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/3dzef-sam3-seed42/3DZeF_SAM3_results_20261231_010641.zip) |
| [Pretrained YOLO11m · Object](detections/gmvmot-yolo11m/) | GMVMOT, 448 sequences | [Test ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-yolo11m-pretrained/GMVMOT_pretrained_YOLO11m_test.zip) · [Validation ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-yolo11m-pretrained/GMVMOT_pretrained_YOLO11m_val.zip) |
| [Fine-tuned YOLO26m · Object](detections/gmvmot-yolo26m/) | GMVMOT, 448 sequences | [Test ZIP](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/resolve/6241368749e2d9c285ad952df3f43850a3ba4f3d/05_detections/GMVMOT_v1.0_DET1_test.zip) · [All splits](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/tree/main/05_detections) |

YOLO26m was fine-tuned separately for each pedestrian dataset. The combined ZIP includes the MultiviewX predictions. For GMVMOT, YOLO26m was fine-tuned across all 67 scene categories. YOLO11m uses the original COCO weights and treats all 80 classes as objects.

## Pedestrian detection

Detectors are ordered by mean F1 across the three datasets, with equal weight for each dataset. All scores are percentages. Precision, recall and F1 use one-to-one box matching at IoU ≥ 0.50 in each camera frame. Counts are pooled within each dataset. AP50–95 averages ten IoU thresholds from 0.50 to 0.95.

### WILDTRACK

| Metric | ChatGPT 6.3 | Pretrained YOLO11m | Fine-tuned YOLO26m |
| :--- | ---: | ---: | ---: |
| Precision | 60.62 | 51.75 | 73.48 |
| Recall | 55.36 | 63.43 | 85.43 |
| F1 | 57.87 | 57.00 | 79.00 |
| AP50 | 36.67 | 48.45 | 78.31 |
| AP75 | 6.41 | 6.83 | 50.53 |
| AP50–95 | 14.01 | 17.86 | 47.54 |

### MultiviewX

| Metric | ChatGPT 6.3 | Pretrained YOLO11m | Fine-tuned YOLO26m |
| :--- | ---: | ---: | ---: |
| Precision | 29.21 | 68.32 | 91.35 |
| Recall | 18.51 | 65.51 | 86.38 |
| F1 | 22.66 | 66.88 | 88.80 |
| AP50 | 6.15 | 55.82 | 85.54 |
| AP75 | 0.20 | 18.85 | 81.04 |
| AP50–95 | 1.56 | 25.59 | 70.90 |

### MvMHAT-13

| Metric | ChatGPT 6.3 | Pretrained YOLO11m | Fine-tuned YOLO26m |
| :--- | ---: | ---: | ---: |
| Precision | 46.91 | 79.74 | 90.69 |
| Recall | 50.47 | 85.26 | 92.90 |
| F1 | 48.62 | 82.41 | 91.78 |
| AP50 | 25.93 | 80.99 | 90.74 |
| AP75 | 2.17 | 42.00 | 73.66 |
| AP50–95 | 7.26 | 46.04 | 67.19 |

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

## GMVMOT · Object detection

The IV.2 test split covers 653,220 camera frames from 448 six-view sequences. The percentages below use the saved boxes before tracking. Precision, recall and F1 use IoU ≥ 0.50.

| Detector | Precision | Recall | F1 | AP50 | AP75 | AP50–95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Pretrained YOLO11m](detections/gmvmot-yolo11m/) | 80.77 | 28.34 | 41.96 | 25.76 | 20.80 | 19.42 |
| [Fine-tuned YOLO26m](detections/gmvmot-yolo26m/) | 94.08 | 94.27 | 94.17 | 93.76 | 83.85 | 76.04 |

YOLO11m provides a pretrained baseline. The official IV.2 DET1 input remains the fine-tuned YOLO26m release.

[YOLO11m files and validation metrics](detections/gmvmot-yolo11m/) · [YOLO26m evaluation protocol](detections/gmvmot-yolo26m/) · [Test metrics (CSV)](detections/box-metrics.csv)
