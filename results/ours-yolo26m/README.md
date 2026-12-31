# Table II(c) · Ours with fine-tuned YOLO26m

[Full table](../README.md) · [Compact table](../table-ii.md) · [All metrics](metrics.csv) · [By scene](scenes.csv) · [By camera](cameras.csv) · [SHA-256](SHA256SUMS)

Within each dataset, the same saved YOLO26m detections feed three frozen Ours R18-D trackers. Table II reports the arithmetic mean of tracking seeds 42, 43 and 44. IDSW is a count, so its mean can be fractional. The other five scores are percentages.

| Dataset | Tracking seed | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | GIDF1 ↑ |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| WILDTRACK | **Mean** | 47.119 | 53.281 | 43.967 | 824.667 | 57.978 | 50.797 |
| MultiviewX | **Mean** | 58.125 | 62.565 | 61.744 | 2283.667 | 70.764 | 61.653 |
| MvMHAT-13 | **Mean** | 59.088 | 62.244 | 82.758 | 2406.333 | 75.018 | 54.852 |

## Download predictions

| Dataset | Tracks and scores | Detector input | Scored images | Scored boxes |
| :--- | :--- | :--- | ---: | ---: |
| WILDTRACK | [3 seeds](WILDTRACK_Ours_YOLO26m.zip) | [YOLO26m](../../detections/yolo26m/YOLO26m_test.zip) | 273 | 5,904 |
| MultiviewX | [3 seeds](MultiviewX_Ours_YOLO26m.zip) | [YOLO26m](../../detections/yolo26m/YOLO26m_test.zip) | 414 | 12,440 |
| MvMHAT-13 | [3 seeds](MvMHAT-13_Ours_YOLO26m.zip) | [YOLO26m](../../detections/yolo26m/YOLO26m_test.zip) | 30,251 | 187,262 |

The YOLO26m links point to one archive covering all three datasets. Its SHA-256 is `a680ee41336fedea850010110a27f083af36eb0fee72097e890038ea115281cf`. Each tracking ZIP contains the final MOT files in `tracks/<seed>/<scene>/c<camera>.txt`, scores, input metadata and SHA-256 checksums. Frame numbers refer to the original images. Cameras are zero-based. The first six fields give frame, global ID, x, y, width and height in pixels. IDs are scoped to one seed and scene. Each output box was matched exactly to an input box in its camera and frame. No interpolated boxes are included.

## Scores by seed

| Dataset | Tracking seed | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | GIDF1 ↑ |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| WILDTRACK | 42 | 44.897 | 50.398 | 41.650 | 924 | 56.999 | 47.278 |
| WILDTRACK | 43 | 46.797 | 52.298 | 44.506 | 796 | 58.267 | 50.010 |
| WILDTRACK | 44 | 49.663 | 57.147 | 45.746 | 754 | 58.668 | 55.105 |
| WILDTRACK | **Mean** | 47.119 | 53.281 | 43.967 | 824.667 | 57.978 | 50.797 |
| WILDTRACK | Sample SD | 2.399 | 3.480 | 2.100 | 88.551 | 0.871 | 3.973 |
| MultiviewX | 42 | 56.621 | 60.169 | 60.900 | 2392 | 70.727 | 59.229 |
| MultiviewX | 43 | 58.512 | 63.055 | 61.934 | 2258 | 70.685 | 62.166 |
| MultiviewX | 44 | 59.241 | 64.471 | 62.397 | 2201 | 70.880 | 63.564 |
| MultiviewX | **Mean** | 58.125 | 62.565 | 61.744 | 2283.667 | 70.764 | 61.653 |
| MultiviewX | Sample SD | 1.352 | 2.192 | 0.767 | 98.053 | 0.102 | 2.213 |
| MvMHAT-13 | 42 | 59.505 | 63.131 | 82.683 | 2568 | 74.899 | 56.911 |
| MvMHAT-13 | 43 | 59.275 | 62.708 | 82.825 | 2288 | 75.064 | 55.718 |
| MvMHAT-13 | 44 | 58.484 | 60.892 | 82.765 | 2363 | 75.092 | 51.926 |
| MvMHAT-13 | **Mean** | 59.088 | 62.244 | 82.758 | 2406.333 | 75.018 | 54.852 |
| MvMHAT-13 | Sample SD | 0.536 | 1.190 | 0.072 | 144.943 | 0.105 | 2.603 |

## Evaluation

- Each dataset has its own person detector fine-tuned from the same COCO YOLO26m weights for 15 epochs with seed 42 and batch size 4. The validation split selects the checkpoint. The detector seed is independent of the three tracking seeds.
- Detection uses Ultralytics 8.4.135, image size 960, batch size 8, confidence threshold 0.25, at most 300 boxes per image and the end-to-end head. All three inputs come from the [shared release at 6f3cc4d](https://github.com/MinghaoChen-commit/GMVMOT/tree/6f3cc4df3598ba8e2e0d531ec5efc58e3a8e017d/detections/yolo26m). Its MultiviewX boxes and scores are byte-identical to the inputs used for the previously sealed runs.
- WILDTRACK uses frame 1800 for initialization and scores 1805–1995 in steps of five. MultiviewX initializes at 330 and scores 331–399. All 13 MvMHAT scenes start with an empty tracking state and score the full test windows.
- The 2026-12-23 TIP scorer checks sealed predictions against the new detection stream using its DET1 interface. It keeps the original evaluation windows, reference data, geometry and metrics. HOTA and IDF1 average cameras within a scene and then average scenes. MOTA, Pair-F1 and global IDF1 use pooled counts.

In the CSV, `Global_IDF1` is GIDF1 and `Pair_F1` is Pair-F1. The per-seed JSON files include SHA-256 hashes for both the input streams and the predictions.
