# Table IV · GMVMOT tracking with pretrained YOLO11m

[Table IV](../README.md#table-iv--multi-view-multi-object-tracking-performance-on-gmvmot) · [Compact table](../table-ii.md#table-iv--multi-view-multi-object-tracking-performance-on-gmvmot) · [All inputs](../gmvmot.md) · [Input detections](../../detections/gmvmot-yolo11m/) · [GitHub Release](https://github.com/MinghaoChen-commit/GMVMOT/releases/tag/gmvmot-iv2-ours-yolo11m-seed42)

Both trackers used seed 42 and the same saved detections from COCO-pretrained YOLO11m. All 80 classes were merged into a single object class. The detector received no GMVMOT fine-tuning. Ours (2D) uses the frozen R17-D tracker, whose original training included YOLO26m detections from the training split. Ours (3D) uses the frozen Native17-D tracker.

## Test results

| Method | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | GIDF1 ↑ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ours (2D) | 32.69 | 34.75 | 20.19 | 244,298 | 13.52 | 21.81 |
| Ours (3D) | 31.11 | 35.22 | 17.42 | 285,316 | 21.39 | 25.07 |

## Validation results

| Method | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | GIDF1 ↑ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ours (2D) | 33.83 | 36.18 | 20.16 | 156,921 | 13.22 | 22.87 |
| Ours (3D) | 31.81 | 35.82 | 17.48 | 180,767 | 21.61 | 26.71 |

All scores are percentages except IDSW, which counts identity switches. GIDF1 denotes global IDF1. The [aggregation rules](../gmvmot.md#how-scores-are-combined) apply to both splits. Each sequence starts with an empty tracker state. Predictions were sealed before scoring, and a second implementation checked the scores for every sequence.

## Downloads

| Split | Time window | Camera frames | Input boxes | Ours 2D rows | Ours 3D rows | Both trackers |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Test | Final 30% | 653,220 | 6,714,195 | 6,274,481 | 4,669,530 | [Test ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-ours-yolo11m-seed42/GMVMOT_pretrained_YOLO11m_Ours_42_test.zip) |
| Validation | 50% to 70% | 435,450 | 4,513,536 | 4,211,579 | 3,170,840 | [Validation ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-ours-yolo11m-seed42/GMVMOT_pretrained_YOLO11m_Ours_42_val.zip) |

[Overall metrics](metrics.csv) · [By category](categories.csv) · [By sequence](sequences.csv) · [SHA-256 checksums](SHA256SUMS)

The CSVs cover both splits, 67 categories and 448 sequences. The tracking row counts above are before the evaluation ignore filter. In the CSVs, `exact` counts these rows, `pred` counts scored predictions, `Pair_F1` is Pair-F1 and `Global_IDF1` is GIDF1.

## File format

Extract each ZIP into its own directory. Both archives contain `Ours2D/` and `Ours3D/`. Each tracker has 2,688 camera files at `pred/<sequence>/<camera>.txt`. Empty files indicate cameras with no output. Each line contains `frame,track_id,x,y,width,height` with original image coordinates in pixels and a top-left box origin. Frame numbers start at 1 within the segment. IDs link observations across cameras within one sequence.

The `refs/` files retain observation indices. The 3D files also include reconstructed positions. The camera TXT files are the 2D projections used for Table IV. Each tracker includes `pred/run.json`, per-sequence metrics, summary scores and independent verification results.

## Download and verify

Run in a new directory. These commands download both splits and verify all five files.

~~~sh
base=https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-ours-yolo11m-seed42
for file in GMVMOT_pretrained_YOLO11m_Ours_42_test.zip GMVMOT_pretrained_YOLO11m_Ours_42_val.zip metrics.csv categories.csv sequences.csv SHA256SUMS
do
  curl -fLO "$base/$file" || exit 1
done
sha256sum -c SHA256SUMS
~~~
