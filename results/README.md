# Table II · Multi-View 2D Tracking

Columns follow the mean detection F1 across all three datasets, from lowest to highest. Each header shows the F1 for that dataset at IoU ≥ 0.50. GT is the reference. A dash (—) marks an unreported score.

## WILDTRACK

| Method · HOTA ↑ | ChatGPT 6.3<br><sub>F1 57.87%</sub> | Pretrained YOLO11m<br><sub>F1 57.00%</sub> | Fine-tuned YOLO26m<br><sub>F1 79.00%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 32.37 | — | 64.74 |
| GMT [14] | — | 33.45 | — | 54.16 |
| MvMHAT [4] | — | 15.24 | — | 59.08 |
| MvMHAT++ [13] | — | 21.34 | — | 63.42 |
| UMPN [15] | — | 32.79 | — | 94.51 |
| MV-GLMB-AB* | — | 34.28 | — | 64.53 |
| ReST [7] | — | 35.67 | — | 95.48 |
| Ours (no co-evolution) | — | <ins>42.54</ins> | — | <ins>99.39</ins> |
| **Ours (full model)** | — | **42.69** | 47.12 | **99.48** |

| Method · IDF1 ↑ | ChatGPT 6.3<br><sub>F1 57.87%</sub> | Pretrained YOLO11m<br><sub>F1 57.00%</sub> | Fine-tuned YOLO26m<br><sub>F1 79.00%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 40.65 | — | 75.69 |
| GMT [14] | — | 43.40 | — | 55.04 |
| MvMHAT [4] | — | 16.34 | — | 62.96 |
| MvMHAT++ [13] | — | 24.72 | — | 72.79 |
| UMPN [15] | — | 43.98 | — | 94.11 |
| MV-GLMB-AB* | — | 46.31 | — | 67.77 |
| ReST [7] | — | 44.52 | — | 94.39 |
| Ours (no co-evolution) | — | <ins>57.46</ins> | — | <ins>99.47</ins> |
| **Ours (full model)** | — | **57.87** | 53.28 | **99.56** |

| Method · MOTA ↑ | ChatGPT 6.3<br><sub>F1 57.87%</sub> | Pretrained YOLO11m<br><sub>F1 57.00%</sub> | Fine-tuned YOLO26m<br><sub>F1 79.00%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | −4.94 | — | 54 |
| GMT [14] | — | 30.03 | — | 47.56 |
| MvMHAT [4] | — | 8.90 | — | 60.83 |
| MvMHAT++ [13] | — | 12.73 | — | 67.07 |
| UMPN [15] | — | 27.11 | — | 97.36 |
| MV-GLMB-AB* | — | **35.81** | — | 74.92 |
| ReST [7] | — | −4.75 | — | 98.25 |
| Ours (no co-evolution) | — | 30.16 | — | <ins>99.62</ins> |
| **Ours (full model)** | — | <ins>30.20</ins> | 43.97 | **99.71** |

| Method · IDSW ↓ | ChatGPT 6.3<br><sub>F1 57.87%</sub> | Pretrained YOLO11m<br><sub>F1 57.00%</sub> | Fine-tuned YOLO26m<br><sub>F1 79.00%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 143 | — | 130 |
| GMT [14] | — | <ins>47</ins> | — | 157 |
| MvMHAT [4] | — | 54 | — | 187 |
| MvMHAT++ [13] | — | **26** | — | 224 |
| UMPN [15] | — | 103 | — | 115 |
| MV-GLMB-AB* | — | 535 | — | 833 |
| ReST [7] | — | 459 | — | 89 |
| Ours (no co-evolution) | — | 255 | — | <ins>19</ins> |
| **Ours (full model)** | — | 237 | 824.67 | **15** |

| Method · Pair-F1 ↑ | ChatGPT 6.3<br><sub>F1 57.87%</sub> | Pretrained YOLO11m<br><sub>F1 57.00%</sub> | Fine-tuned YOLO26m<br><sub>F1 79.00%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 12.44 | — | 30.41 |
| GMT [14] | — | 25.15 | — | 51.08 |
| MvMHAT [4] | — | 0.10 | — | 0.05 |
| MvMHAT++ [13] | — | 0.13 | — | 2.84 |
| UMPN [15] | — | 19.76 | — | 91.60 |
| MV-GLMB-AB* | — | 32.04 | — | 66.37 |
| ReST [7] | — | 45.92 | — | <ins>99.95</ins> |
| Ours (no co-evolution) | — | <ins>46.74</ins> | — | **100** |
| **Ours (full model)** | — | **47.14** | 57.98 | **100** |

| Method · GIDF1 ↑ | ChatGPT 6.3<br><sub>F1 57.87%</sub> | Pretrained YOLO11m<br><sub>F1 57.00%</sub> | Fine-tuned YOLO26m<br><sub>F1 79.00%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 23.52 | — | 41.69 |
| GMT [14] | — | 42.09 | — | 51.71 |
| MvMHAT [4] | — | 11.17 | — | 16.30 |
| MvMHAT++ [13] | — | 17.35 | — | 19.90 |
| UMPN [15] | — | 42.16 | — | 91.64 |
| MV-GLMB-AB* | — | 42.29 | — | 64.43 |
| ReST [7] | — | 44.28 | — | 94.35 |
| Ours (no co-evolution) | — | <ins>57.89</ins> | — | <ins>99.41</ins> |
| **Ours (full model)** | — | **58.59** | 50.80 | **99.51** |

## MultiviewX

| Method · HOTA ↑ | ChatGPT 6.3<br><sub>F1 22.66%</sub> | Pretrained YOLO11m<br><sub>F1 66.88%</sub> | Fine-tuned YOLO26m<br><sub>F1 88.80%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 18.17 | — | 31.69 |
| GMT [14] | — | **35.88** | — | 77.32 |
| MvMHAT [4] | — | 11.52 | — | 26.17 |
| MvMHAT++ [13] | — | 15.87 | — | 41.98 |
| UMPN [15] | — | 28.84 | — | 90.23 |
| MV-GLMB-AB* | — | 30.86 | — | 63.87 |
| ReST [7] | — | 12.57 | — | 21.25 |
| Ours (no co-evolution) | — | 31.03 | — | <ins>90.65</ins> |
| **Ours (full model)** | — | <ins>31.61</ins> | 58.12 | **91.47** |

| Method · IDF1 ↑ | ChatGPT 6.3<br><sub>F1 22.66%</sub> | Pretrained YOLO11m<br><sub>F1 66.88%</sub> | Fine-tuned YOLO26m<br><sub>F1 88.80%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 25.03 | — | 40.37 |
| GMT [14] | — | **51.66** | — | 79.25 |
| MvMHAT [4] | — | 14.45 | — | 31.52 |
| MvMHAT++ [13] | — | 21.20 | — | 55.92 |
| UMPN [15] | — | 41.23 | — | 87.88 |
| MV-GLMB-AB* | — | <ins>42.39</ins> | — | 65.32 |
| ReST [7] | — | 4.44 | — | 4.53 |
| Ours (no co-evolution) | — | 39.21 | — | <ins>88.47</ins> |
| **Ours (full model)** | — | 40.42 | 62.57 | **89.58** |

| Method · MOTA ↑ | ChatGPT 6.3<br><sub>F1 22.66%</sub> | Pretrained YOLO11m<br><sub>F1 66.88%</sub> | Fine-tuned YOLO26m<br><sub>F1 88.80%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | −1.58 | — | 31.81 |
| GMT [14] | — | **42.26** | — | 79.96 |
| MvMHAT [4] | — | 6.32 | — | 18.67 |
| MvMHAT++ [13] | — | 9.08 | — | 46.67 |
| UMPN [15] | — | 31.31 | — | **98.33** |
| MV-GLMB-AB* | — | <ins>38.95</ins> | — | 73.36 |
| ReST [7] | — | −26.06 | — | 4.47 |
| Ours (no co-evolution) | — | 29.48 | — | 94.98 |
| **Ours (full model)** | — | 30.11 | 61.74 | <ins>95.33</ins> |

| Method · IDSW ↓ | ChatGPT 6.3<br><sub>F1 22.66%</sub> | Pretrained YOLO11m<br><sub>F1 66.88%</sub> | Fine-tuned YOLO26m<br><sub>F1 88.80%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 847 | — | 1,362 |
| GMT [14] | — | <ins>226</ins> | — | <ins>375</ins> |
| MvMHAT [4] | — | **189** | — | 1,174 |
| MvMHAT++ [13] | — | 239 | — | 1,134 |
| UMPN [15] | — | 514 | — | **164** |
| MV-GLMB-AB* | — | 2,005 | — | 2,228 |
| ReST [7] | — | 8,051 | — | 12,568 |
| Ours (no co-evolution) | — | 2,649 | — | 660 |
| **Ours (full model)** | — | 2,569 | 2283.67 | 614 |

| Method · Pair-F1 ↑ | ChatGPT 6.3<br><sub>F1 22.66%</sub> | Pretrained YOLO11m<br><sub>F1 66.88%</sub> | Fine-tuned YOLO26m<br><sub>F1 88.80%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 4.12 | — | 12.37 |
| GMT [14] | — | 38.03 | — | 80.60 |
| MvMHAT [4] | — | 0 | — | 0.01 |
| MvMHAT++ [13] | — | 5.55 | — | 34.45 |
| UMPN [15] | — | 27.36 | — | 81.98 |
| MV-GLMB-AB* | — | 34.58 | — | 67 |
| ReST [7] | — | 0 | — | 0 |
| Ours (no co-evolution) | — | <ins>45.80</ins> | — | **93.56** |
| **Ours (full model)** | — | **46** | 70.76 | <ins>93.43</ins> |

| Method · GIDF1 ↑ | ChatGPT 6.3<br><sub>F1 22.66%</sub> | Pretrained YOLO11m<br><sub>F1 66.88%</sub> | Fine-tuned YOLO26m<br><sub>F1 88.80%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 12.79 | — | 21.77 |
| GMT [14] | — | **50.33** | — | 79.16 |
| MvMHAT [4] | — | 6.97 | — | 11.47 |
| MvMHAT++ [13] | — | 16.62 | — | 44.70 |
| UMPN [15] | — | 38.42 | — | 80.42 |
| MV-GLMB-AB* | — | <ins>40.68</ins> | — | 64.26 |
| ReST [7] | — | 0.85 | — | 0.81 |
| Ours (no co-evolution) | — | 37.14 | — | <ins>87.33</ins> |
| **Ours (full model)** | — | 38.54 | 61.65 | **88.46** |

## MvMHAT

| Method · HOTA ↑ | ChatGPT 6.3<br><sub>F1 48.62%</sub> | Pretrained YOLO11m<br><sub>F1 82.41%</sub> | Fine-tuned YOLO26m<br><sub>F1 91.78%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 54.17 | — | 82.24 |
| GMT [14] | — | **64.24** | — | 80.60 |
| MvMHAT [4] | — | 52.70 | — | <ins>84.65</ins> |
| MvMHAT++ [13] | — | <ins>54.91</ins> | — | 83.17 |
| UMPN [15] | — | 51.75 | — | 79.37 |
| MV-GLMB-AB* | — | 42.19 | — | 56.86 |
| ReST [7] | — | 36.29 | — | 54.01 |
| Ours (no co-evolution) | — | 53.83 | — | 83.78 |
| **Ours (full model)** | — | 54.82 | 59.09 | **84.97** |

| Method · IDF1 ↑ | ChatGPT 6.3<br><sub>F1 48.62%</sub> | Pretrained YOLO11m<br><sub>F1 82.41%</sub> | Fine-tuned YOLO26m<br><sub>F1 91.78%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 61.47 | — | 83.58 |
| GMT [14] | — | **76.56** | — | 79.73 |
| MvMHAT [4] | — | 62.45 | — | <ins>84.05</ins> |
| MvMHAT++ [13] | — | <ins>67.18</ins> | — | **84.91** |
| UMPN [15] | — | 57.66 | — | 74.47 |
| MV-GLMB-AB* | — | 50.67 | — | 57.52 |
| ReST [7] | — | 33.90 | — | 44.41 |
| Ours (no co-evolution) | — | 59.50 | — | 78.80 |
| **Ours (full model)** | — | 61.39 | 62.24 | 80.37 |

| Method · MOTA ↑ | ChatGPT 6.3<br><sub>F1 48.62%</sub> | Pretrained YOLO11m<br><sub>F1 82.41%</sub> | Fine-tuned YOLO26m<br><sub>F1 91.78%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 61.40 | — | 96.70 |
| GMT [14] | — | **73.82** | — | 90.11 |
| MvMHAT [4] | — | 63.28 | — | 98.79 |
| MvMHAT++ [13] | — | 62.86 | — | 97.80 |
| UMPN [15] | — | 69.63 | — | 97.34 |
| MV-GLMB-AB* | — | 53.42 | — | 68.93 |
| ReST [7] | — | 41.32 | — | 73.36 |
| Ours (no co-evolution) | — | 71.58 | — | <ins>99.63</ins> |
| **Ours (full model)** | — | <ins>71.61</ins> | 82.76 | **99.65** |

| Method · IDSW ↓ | ChatGPT 6.3<br><sub>F1 48.62%</sub> | Pretrained YOLO11m<br><sub>F1 82.41%</sub> | Fine-tuned YOLO26m<br><sub>F1 91.78%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 2,352 | — | 1,465 |
| GMT [14] | — | 1,554 | — | 1,547 |
| MvMHAT [4] | — | **950** | — | **334** |
| MvMHAT++ [13] | — | <ins>1,212</ins> | — | 1,088 |
| UMPN [15] | — | 2,414 | — | 2,749 |
| MV-GLMB-AB* | — | 9,880 | — | 11,437 |
| ReST [7] | — | 40,401 | — | 48,384 |
| Ours (no co-evolution) | — | 2,456 | — | 671 |
| **Ours (full model)** | — | 2,410 | 2406.33 | <ins>636</ins> |

| Method · Pair-F1 ↑ | ChatGPT 6.3<br><sub>F1 48.62%</sub> | Pretrained YOLO11m<br><sub>F1 82.41%</sub> | Fine-tuned YOLO26m<br><sub>F1 91.78%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | <ins>69.12</ins> | — | 81.04 |
| GMT [14] | — | **72.24** | — | 79.56 |
| MvMHAT [4] | — | 27.67 | — | 34.76 |
| MvMHAT++ [13] | — | 61.03 | — | 76.14 |
| UMPN [15] | — | 42.42 | — | 54.30 |
| MV-GLMB-AB* | — | 54.24 | — | 66.64 |
| ReST [7] | — | 42.40 | — | 52.17 |
| Ours (no co-evolution) | — | 67.82 | — | <ins>86.67</ins> |
| **Ours (full model)** | — | 67.80 | 75.02 | **86.83** |

| Method · GIDF1 ↑ | ChatGPT 6.3<br><sub>F1 48.62%</sub> | Pretrained YOLO11m<br><sub>F1 82.41%</sub> | Fine-tuned YOLO26m<br><sub>F1 91.78%</sub> | GT<br><sub>Reference</sub> |
| :--- | ---: | ---: | ---: | ---: |
| CrossMOT [36] | — | 50.99 | — | 76.29 |
| GMT [14] | — | **67.75** | — | 73.34 |
| MvMHAT [4] | — | 37.45 | — | 50.65 |
| MvMHAT++ [13] | — | <ins>58.45</ins> | — | 74.79 |
| UMPN [15] | — | 40.81 | — | 59.27 |
| MV-GLMB-AB* | — | 42.26 | — | 51.36 |
| ReST [7] | — | 20.48 | — | 28.41 |
| Ours (no co-evolution) | — | 51.10 | — | <ins>76.45</ins> |
| **Ours (full model)** | — | 52.96 | 54.85 | **78.24** |

## Notes

Bold and underlined scores mark the best and second-best methods within each input column. Higher is better for ↑ and lower is better for ↓. IDSW counts identity switches. GIDF1 denotes global IDF1.

All methods using pretrained YOLO11m share the same detections and original confidence scores. GT provides 2D boxes without identities or cross-view correspondences.

For Ours (full model) with fine-tuned YOLO26m, the scores are means over seeds 42, 43 and 44. IDSW is averaged before rounding.

Dataset references follow the manuscript. WILDTRACK [6], MultiviewX [16], MvMHAT [4]. The asterisk marks MV-GLMB-AB as adapted to the evaluation protocol.
