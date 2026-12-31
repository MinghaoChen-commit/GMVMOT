# Table II · Compact view

[WILDTRACK](#wildtrack) · [MultiviewX](#multiviewx) · [MvMHAT](#mvmhat)

[Compare methods](README.md) · [GMVMOT results](README.md#gmvmot-test-results)

**Best** · <ins>Second best</ins> · — Unreported

[Table II(c) scores and tracks](ours-yolo26m/) · Means over seeds 42, 43 and 44. IDSW is averaged before rounding.

## WILDTRACK

**DET** · Pretrained YOLO11m

<details open>
<summary><strong>Ours (full model)</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | **42.69** | **99.48** |
| IDF1↑ | **57.87** | **99.56** |
| MOTA↑ | <ins>30.20</ins> | **99.71** |
| IDSW↓ | 237 | **15** |
| Pair-F1↑ | **47.14** | **100** |
| GIDF1↑ | **58.59** | **99.51** |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | 47.12 |
| IDF1↑ | — | 53.28 |
| MOTA↑ | — | 43.97 |
| IDSW↓ | — | 824.67 |
| Pair-F1↑ | — | 57.98 |
| GIDF1↑ | — | 50.80 |

</details>

</details>

<details>
<summary><strong>Ours (no co-evolution)</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | <ins>42.54</ins> | <ins>99.39</ins> |
| IDF1↑ | <ins>57.46</ins> | <ins>99.47</ins> |
| MOTA↑ | 30.16 | <ins>99.62</ins> |
| IDSW↓ | 255 | <ins>19</ins> |
| Pair-F1↑ | <ins>46.74</ins> | **100** |
| GIDF1↑ | <ins>57.89</ins> | <ins>99.41</ins> |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>CrossMOT [36]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 32.37 | 64.74 |
| IDF1↑ | 40.65 | 75.69 |
| MOTA↑ | −4.94 | 54 |
| IDSW↓ | 143 | 130 |
| Pair-F1↑ | 12.44 | 30.41 |
| GIDF1↑ | 23.52 | 41.69 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>GMT [14]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 33.45 | 54.16 |
| IDF1↑ | 43.40 | 55.04 |
| MOTA↑ | 30.03 | 47.56 |
| IDSW↓ | <ins>47</ins> | 157 |
| Pair-F1↑ | 25.15 | 51.08 |
| GIDF1↑ | 42.09 | 51.71 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MvMHAT [4]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 15.24 | 59.08 |
| IDF1↑ | 16.34 | 62.96 |
| MOTA↑ | 8.90 | 60.83 |
| IDSW↓ | 54 | 187 |
| Pair-F1↑ | 0.10 | 0.05 |
| GIDF1↑ | 11.17 | 16.30 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MvMHAT++ [13]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 21.34 | 63.42 |
| IDF1↑ | 24.72 | 72.79 |
| MOTA↑ | 12.73 | 67.07 |
| IDSW↓ | **26** | 224 |
| Pair-F1↑ | 0.13 | 2.84 |
| GIDF1↑ | 17.35 | 19.90 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>UMPN [15]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 32.79 | 94.51 |
| IDF1↑ | 43.98 | 94.11 |
| MOTA↑ | 27.11 | 97.36 |
| IDSW↓ | 103 | 115 |
| Pair-F1↑ | 19.76 | 91.60 |
| GIDF1↑ | 42.16 | 91.64 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MV-GLMB-AB*</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 34.28 | 64.53 |
| IDF1↑ | 46.31 | 67.77 |
| MOTA↑ | **35.81** | 74.92 |
| IDSW↓ | 535 | 833 |
| Pair-F1↑ | 32.04 | 66.37 |
| GIDF1↑ | 42.29 | 64.43 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>ReST [7]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 35.67 | 95.48 |
| IDF1↑ | 44.52 | 94.39 |
| MOTA↑ | −4.75 | 98.25 |
| IDSW↓ | 459 | 89 |
| Pair-F1↑ | 45.92 | <ins>99.95</ins> |
| GIDF1↑ | 44.28 | 94.35 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

[Back to datasets](#table-ii--compact-view) · [Compare methods](README.md#wildtrack)

## MultiviewX

**DET** · Pretrained YOLO11m

<details open>
<summary><strong>Ours (full model)</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | <ins>31.61</ins> | **91.47** |
| IDF1↑ | 40.42 | **89.58** |
| MOTA↑ | 30.11 | <ins>95.33</ins> |
| IDSW↓ | 2,569 | 614 |
| Pair-F1↑ | **46** | <ins>93.43</ins> |
| GIDF1↑ | 38.54 | **88.46** |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | 58.12 |
| IDF1↑ | — | 62.57 |
| MOTA↑ | — | 61.74 |
| IDSW↓ | — | 2283.67 |
| Pair-F1↑ | — | 70.76 |
| GIDF1↑ | — | 61.65 |

</details>

</details>

<details>
<summary><strong>Ours (no co-evolution)</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 31.03 | <ins>90.65</ins> |
| IDF1↑ | 39.21 | <ins>88.47</ins> |
| MOTA↑ | 29.48 | 94.98 |
| IDSW↓ | 2,649 | 660 |
| Pair-F1↑ | <ins>45.80</ins> | **93.56** |
| GIDF1↑ | 37.14 | <ins>87.33</ins> |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>CrossMOT [36]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 18.17 | 31.69 |
| IDF1↑ | 25.03 | 40.37 |
| MOTA↑ | −1.58 | 31.81 |
| IDSW↓ | 847 | 1,362 |
| Pair-F1↑ | 4.12 | 12.37 |
| GIDF1↑ | 12.79 | 21.77 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>GMT [14]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | **35.88** | 77.32 |
| IDF1↑ | **51.66** | 79.25 |
| MOTA↑ | **42.26** | 79.96 |
| IDSW↓ | <ins>226</ins> | <ins>375</ins> |
| Pair-F1↑ | 38.03 | 80.60 |
| GIDF1↑ | **50.33** | 79.16 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MvMHAT [4]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 11.52 | 26.17 |
| IDF1↑ | 14.45 | 31.52 |
| MOTA↑ | 6.32 | 18.67 |
| IDSW↓ | **189** | 1,174 |
| Pair-F1↑ | 0 | 0.01 |
| GIDF1↑ | 6.97 | 11.47 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MvMHAT++ [13]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 15.87 | 41.98 |
| IDF1↑ | 21.20 | 55.92 |
| MOTA↑ | 9.08 | 46.67 |
| IDSW↓ | 239 | 1,134 |
| Pair-F1↑ | 5.55 | 34.45 |
| GIDF1↑ | 16.62 | 44.70 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>UMPN [15]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 28.84 | 90.23 |
| IDF1↑ | 41.23 | 87.88 |
| MOTA↑ | 31.31 | **98.33** |
| IDSW↓ | 514 | **164** |
| Pair-F1↑ | 27.36 | 81.98 |
| GIDF1↑ | 38.42 | 80.42 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MV-GLMB-AB*</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 30.86 | 63.87 |
| IDF1↑ | <ins>42.39</ins> | 65.32 |
| MOTA↑ | <ins>38.95</ins> | 73.36 |
| IDSW↓ | 2,005 | 2,228 |
| Pair-F1↑ | 34.58 | 67 |
| GIDF1↑ | <ins>40.68</ins> | 64.26 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>ReST [7]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 12.57 | 21.25 |
| IDF1↑ | 4.44 | 4.53 |
| MOTA↑ | −26.06 | 4.47 |
| IDSW↓ | 8,051 | 12,568 |
| Pair-F1↑ | 0 | 0 |
| GIDF1↑ | 0.85 | 0.81 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

[Back to datasets](#table-ii--compact-view) · [Compare methods](README.md#multiviewx)

## MvMHAT

**DET** · Pretrained YOLO11m

<details open>
<summary><strong>Ours (full model)</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 54.82 | **84.97** |
| IDF1↑ | 61.39 | 80.37 |
| MOTA↑ | <ins>71.61</ins> | **99.65** |
| IDSW↓ | 2,410 | <ins>636</ins> |
| Pair-F1↑ | 67.80 | **86.83** |
| GIDF1↑ | 52.96 | **78.24** |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | 59.09 |
| IDF1↑ | — | 62.24 |
| MOTA↑ | — | 82.76 |
| IDSW↓ | — | 2406.33 |
| Pair-F1↑ | — | 75.02 |
| GIDF1↑ | — | 54.85 |

</details>

</details>

<details>
<summary><strong>Ours (no co-evolution)</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 53.83 | 83.78 |
| IDF1↑ | 59.50 | 78.80 |
| MOTA↑ | 71.58 | <ins>99.63</ins> |
| IDSW↓ | 2,456 | 671 |
| Pair-F1↑ | 67.82 | <ins>86.67</ins> |
| GIDF1↑ | 51.10 | <ins>76.45</ins> |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>CrossMOT [36]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 54.17 | 82.24 |
| IDF1↑ | 61.47 | 83.58 |
| MOTA↑ | 61.40 | 96.70 |
| IDSW↓ | 2,352 | 1,465 |
| Pair-F1↑ | <ins>69.12</ins> | 81.04 |
| GIDF1↑ | 50.99 | 76.29 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>GMT [14]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | **64.24** | 80.60 |
| IDF1↑ | **76.56** | 79.73 |
| MOTA↑ | **73.82** | 90.11 |
| IDSW↓ | 1,554 | 1,547 |
| Pair-F1↑ | **72.24** | 79.56 |
| GIDF1↑ | **67.75** | 73.34 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MvMHAT [4]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 52.70 | <ins>84.65</ins> |
| IDF1↑ | 62.45 | <ins>84.05</ins> |
| MOTA↑ | 63.28 | 98.79 |
| IDSW↓ | **950** | **334** |
| Pair-F1↑ | 27.67 | 34.76 |
| GIDF1↑ | 37.45 | 50.65 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MvMHAT++ [13]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | <ins>54.91</ins> | 83.17 |
| IDF1↑ | <ins>67.18</ins> | **84.91** |
| MOTA↑ | 62.86 | 97.80 |
| IDSW↓ | <ins>1,212</ins> | 1,088 |
| Pair-F1↑ | 61.03 | 76.14 |
| GIDF1↑ | <ins>58.45</ins> | 74.79 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>UMPN [15]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 51.75 | 79.37 |
| IDF1↑ | 57.66 | 74.47 |
| MOTA↑ | 69.63 | 97.34 |
| IDSW↓ | 2,414 | 2,749 |
| Pair-F1↑ | 42.42 | 54.30 |
| GIDF1↑ | 40.81 | 59.27 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>MV-GLMB-AB*</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 42.19 | 56.86 |
| IDF1↑ | 50.67 | 57.52 |
| MOTA↑ | 53.42 | 68.93 |
| IDSW↓ | 9,880 | 11,437 |
| Pair-F1↑ | 54.24 | 66.64 |
| GIDF1↑ | 42.26 | 51.36 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

<details>
<summary><strong>ReST [7]</strong></summary>

| Metric | (a) DET | (d) GT |
| :--- | ---: | ---: |
| HOTA↑ | 36.29 | 54.01 |
| IDF1↑ | 33.90 | 44.41 |
| MOTA↑ | 41.32 | 73.36 |
| IDSW↓ | 40,401 | 48,384 |
| Pair-F1↑ | 42.40 | 52.17 |
| GIDF1↑ | 20.48 | 28.41 |

<details>
<summary>(b) ChatGPT 6.3 · (c) Fine-tuned YOLO26m</summary>

| Metric | ChatGPT 6.3 | Fine-tuned YOLO26m |
| :--- | ---: | ---: |
| HOTA↑ | — | — |
| IDF1↑ | — | — |
| MOTA↑ | — | — |
| IDSW↓ | — | — |
| Pair-F1↑ | — | — |
| GIDF1↑ | — | — |

</details>

</details>

[Back to datasets](#table-ii--compact-view) · [Compare methods](README.md#mvmhat)

**Metric notes**

Scores are ranked within each dataset and input setting.

IDSW counts identity switches. GIDF1 denotes global IDF1. Higher scores are better for ↑ and lower counts are better for ↓.

All methods in Table II(a) use the same [detections from pretrained YOLO11m](../detections/yolo11m/), with the original confidence scores. GT supplies 2D boxes without identity labels or cross-view correspondences.

Dataset references follow the manuscript. WILDTRACK [6], MultiviewX [16], MvMHAT [4]. The asterisk marks MV-GLMB-AB as adapted to the evaluation protocol.
