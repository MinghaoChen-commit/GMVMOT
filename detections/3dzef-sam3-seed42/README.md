# 3D-ZeF · SAM 3 · seed 42

These are SAM 3 detection predictions for sequences 05–08. No test labels or tracking scores are included.

Download 3DZeF_SAM3_results_20261231_010641.zip and SHA256SUMS together. On Linux run

    sha256sum -c SHA256SUMS
    unzip 3DZeF_SAM3_results_20261231_010641.zip
    cd delivery && sha256sum -c SHA256SUMS

The four JSON files each contain two views. Camera 0 is top and 1 is front. Frames 0 through 899 correspond to JPEGs 000001 through 000900. Each annotation stores the original body bbox (xyxy), an independently regressed head_xy in pixels, and the score. Empty frames are retained. Use head_xy for the head ray and keep the width and height of the original box.

One shared model was trained on 01–02 for five epochs with the sole text prompt fish. Epoch 5 was selected on 03–04 with pooled head F1 at 20 pixels. Threshold 0.25. The validation history applies to 03–04 only.

Data from Pedersen et al., [3D-ZeF](https://huggingface.co/datasets/vapaau/3D-ZeF/tree/02bb9e85c146b55671ffd7c66f8ce6a9a697ad7d). Uses [Meta SAM 3](https://github.com/facebookresearch/sam3) under the [SAM License](https://github.com/facebookresearch/sam3/blob/main/LICENSE). The public [Transformers release](https://huggingface.co/Biodiversitas/sam3/tree/71ca477264cffd7a304745d2bf0607e6241bf763) matched facebook/sam3 revision 3c879f39826c281e95690f02c7821c4de09afae7. No trained parameters or raw images are distributed.
