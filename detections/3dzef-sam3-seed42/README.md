# 3D-ZeF · SAM3 · seed 42

[Test detections (ZIP)](https://raw.githubusercontent.com/MinghaoChen-commit/GMVMOT/main/detections/3dzef-sam3-seed42/3DZeF_SAM3_results_20261231_010641.zip) · [SHA-256](SHA256SUMS) · [Detection metrics (CSV)](metrics.csv)

## Detection performance

The test set covers sequences 05–08. Each has 900 synchronized frames in each of two views. The detector returned 30,450 predictions across 7,200 camera frames, including 1,972 frames with no detections.

The evaluation uses the center of each anonymous reference box as a fish head point. Each predicted head can match at most one reference point within 20 pixels in the same camera frame. Each reference can be matched once. The assignment maximizes the number of matches and breaks ties by distance. Precision, recall and F1 use pooled counts and are reported as percentages. These scores measure head localization. Body-box AP and 3D tracking accuracy are outside this evaluation.

| Sequence | GT heads | Predictions | Matches | Precision | Recall | F1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 05 | 1,800 | 396 | 308 | 77.78 | 17.11 | 28.05 |
| 06 | 3,312 | 2,557 | 1,750 | 68.44 | 52.84 | 59.64 |
| 07 | 7,326 | 8,664 | 4,456 | 51.43 | 60.82 | 55.73 |
| 08 | 14,735 | 18,833 | 9,238 | 49.05 | 62.69 | 55.04 |
| 05–08 | 27,173 | 30,450 | 15,752 | 51.73 | 57.97 | 54.67 |

| View | GT heads | Predictions | Matches | Precision | Recall | F1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Top | 14,291 | 15,056 | 8,161 | 54.20 | 57.11 | 55.62 |
| Front | 12,882 | 15,394 | 7,591 | 49.31 | 58.93 | 53.69 |

The CSV contains overlapping summaries and individual view rows. For the overall result, use the row for sequences 05–08 and both views.

## Prediction archive

These are SAM 3 detection predictions for sequences 05–08. No test labels or tracking scores are included.

Download 3DZeF_SAM3_results_20261231_010641.zip and SHA256SUMS together. On Linux run

    sha256sum -c SHA256SUMS
    unzip 3DZeF_SAM3_results_20261231_010641.zip
    cd delivery && sha256sum -c SHA256SUMS

The four JSON files each contain two views. Camera 0 is top and 1 is front. Frames 0 through 899 correspond to JPEGs 000001 through 000900. Each annotation stores the original body bbox (xyxy), an independently regressed head_xy in pixels, and the score. Empty frames are retained. Use head_xy for the head ray and keep the width and height of the original box.

One shared model was trained on 01–02 for five epochs with the sole text prompt fish. Epoch 5 was selected on 03–04 with pooled head F1 at 20 pixels. Threshold 0.25. The validation history applies to 03–04 only.

Data from Pedersen et al., [3D-ZeF](https://huggingface.co/datasets/vapaau/3D-ZeF/tree/02bb9e85c146b55671ffd7c66f8ce6a9a697ad7d). Uses [Meta SAM 3](https://github.com/facebookresearch/sam3) under the [SAM License](https://github.com/facebookresearch/sam3/blob/main/LICENSE). The public [Transformers release](https://huggingface.co/Biodiversitas/sam3/tree/71ca477264cffd7a304745d2bf0607e6241bf763) matched facebook/sam3 revision 3c879f39826c281e95690f02c7821c4de09afae7. No trained parameters or raw images are distributed.
