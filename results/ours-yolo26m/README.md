# Table II(c) · Ours with fine-tuned YOLO26m

[Full table](../README.md) · [Compact table](../table-ii.md) · [All metrics](metrics.csv) · [By scene](scenes.csv) · [By camera](cameras.csv) · [SHA-256](SHA256SUMS)

These results cover MultiviewX only. The 12,440 scored detections are shared by three frozen Ours R18-D trackers. Table II reports the arithmetic mean of tracking seeds 42, 43 and 44. IDSW is a count, so its mean can be fractional. The other five scores are percentages.

| Dataset | Tracking seed | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | GIDF1 ↑ |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| MultiviewX | **Mean** | 58.125 | 62.565 | 61.744 | 2283.667 | 70.764 | 61.653 |

## Download predictions

| Dataset | Tracks and scores | Detector input | Scored images | Scored boxes |
| :--- | :--- | :--- | ---: | ---: |
| MultiviewX | [3 seeds](MultiviewX_Ours_YOLO26m.zip) | [YOLO26m](../../detections/multiviewx-yolo26m/MultiviewX_YOLO26m_test.zip) | 414 | 12,440 |

Each tracking ZIP contains the final MOT files in `tracks/<seed>/<scene>/c<camera>.txt`, scores, input metadata and SHA-256 checksums. Frame numbers refer to the original images. Cameras are zero-based. The first six fields give frame, global ID, x, y, width and height in pixels. IDs are scoped to one seed and scene. Each output box was matched exactly to an input box in its camera and frame. No interpolated boxes are included.

## Scores by seed

| Dataset | Tracking seed | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | GIDF1 ↑ |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| MultiviewX | 42 | 56.621 | 60.169 | 60.900 | 2392 | 70.727 | 59.229 |
| MultiviewX | 43 | 58.512 | 63.055 | 61.934 | 2258 | 70.685 | 62.166 |
| MultiviewX | 44 | 59.241 | 64.471 | 62.397 | 2201 | 70.880 | 63.564 |
| MultiviewX | **Mean** | 58.125 | 62.565 | 61.744 | 2283.667 | 70.764 | 61.653 |
| MultiviewX | Sample SD | 1.352 | 2.192 | 0.767 | 98.053 | 0.102 | 2.213 |

## Evaluation

- The MultiviewX person detector was fine-tuned from COCO YOLO26m weights for 15 epochs with SGD, seed 42, batch size 4 and image size 960. The validation split selects the checkpoint. The detector seed is independent of the three tracking seeds.
- Detection uses Ultralytics 8.4.135, FP32, image size 960, batch size 8, confidence threshold 0.25, at most 300 boxes per image and the end-to-end head. MultiviewX uses the [existing CPU release](../../detections/multiviewx-yolo26m/).
- MultiviewX initializes at 330 and scores 331–399.
- The 2026-12-23 TIP scorer checks sealed predictions against the new detection stream using its DET1 interface. It keeps the original evaluation windows, reference data, geometry and metrics. HOTA and IDF1 average cameras within a scene and then average scenes. MOTA, Pair-F1 and global IDF1 use pooled counts.

In the CSV, `Global_IDF1` is GIDF1 and `Pair_F1` is Pair-F1. The per-seed JSON files include SHA-256 hashes for both the input streams and the predictions.
