# GMVMOT · YOLO26m test detections

[Test detections (ZIP)](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/resolve/6241368749e2d9c285ad952df3f43850a3ba4f3d/05_detections/GMVMOT_v1.0_DET1_test.zip) · [All splits](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/tree/6241368749e2d9c285ad952df3f43850a3ba4f3d/05_detections) · [Box metrics (CSV)](../box-metrics.csv) · [Evaluation script](evaluate.py)

## Detection performance

The detector was fine-tuned for 15 epochs with seed 42 on a single object class. The scores use the complete IV.2 test segments from all 448 sequences and six views. This is a separate detection evaluation of the published boxes, before any identity association.

| Detector | Precision | Recall | F1 | AP50 | AP75 | AP50–95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Fine-tuned YOLO26m | 94.08 | 94.27 | 94.17 | 93.76 | 83.85 | 76.04 |

| Camera frames | Valid GT | Raw boxes | Ignored predictions | Scored boxes |
|---:|---:|---:|---:|---:|
| 653,220 | 19,132,270 | 19,171,733 | 192 | 19,171,541 |

| IoU | True positives | False positives | False negatives |
|---:|---:|---:|---:|
| 0.50 | 18,035,761 | 1,135,780 | 1,096,509 |

### Evaluation protocol

- Each sequence uses its final 30% of synchronized time steps. Frames use the segment boundaries in [cameras.csv](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/resolve/6241368749e2d9c285ad952df3f43850a3ba4f3d/05_detections/cameras.csv). All 8,973 camera frames without predictions remain in the evaluation.
- The detector operates at image size 960 with a confidence cutoff of 0.25 and a maximum of 300 detections per image. Coordinates are half-open XYWH in the original 1920 × 1080 images.
- The IV.2 ignore filter protects any prediction with IoU ≥ 0.50 to a valid ground-truth box. Remaining predictions can match ignored boxes one-to-one at IoU ≥ 0.50. Only matched predictions are removed. The same filtered set is used for every metric.
- Precision, recall and F1 use one-to-one, maximum-cardinality matching at IoU ≥ 0.50 per image, with IoU as the tie-breaker. Counts are pooled across all test images. Repeated valid boxes retain their multiplicity.
- AP uses greedy matching in descending confidence order at each IoU threshold, all retained boxes up to the 300-box export limit, and a 101-point interpolated precision envelope. Ties follow sequence, camera, frame and stored row order. AP50–95 averages ten thresholds in steps of 0.05. All rates are percentages. The scores describe the exported detections at the stated cutoff.

### Reproduce

Download [the 2D annotations](https://huggingface.co/datasets/minghaochen-commit/GMVMOT/resolve/b508f63f50f88875f8ce989317ed49248ea28df9/01_boxes/GMVMOT_v1.0_boxes.zip) and the two files listed above for the test split. Put the detection ZIP and cameras.csv under 05_detections. Keep the archives compressed. The script validates both archive hashes and the per-camera prediction hashes.

Tested with Python 3.11, NumPy 1.24.4, SciPy 1.10.1, pandas 1.5.3 and Numba 0.57.0.

~~~sh
python evaluate.py 05_detections GMVMOT_v1.0_boxes.zip
~~~
