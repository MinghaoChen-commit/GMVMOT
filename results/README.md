# Table II · Multi-View 2D Tracking with Shared Detections and Ground-Truth Boxes

[GMVMOT test results](#gmvmot-test-results) · [Category CSV](categories.csv) · [Sequence CSV](sequences.csv)

<table>
<thead>
<tr><th scope="col" rowspan="2">Method</th><th scope="colgroup" colspan="6">WILDTRACK [6]</th><th scope="colgroup" colspan="6">MultiviewX [16]</th><th scope="colgroup" colspan="6">MvMHAT [4]</th></tr>
<tr><th scope="col">HOTA↑</th><th scope="col">IDF1↑</th><th scope="col">MOTA↑</th><th scope="col">IDSW↓</th><th scope="col">Pair-F1↑</th><th scope="col">GIDF1↑</th><th scope="col">HOTA↑</th><th scope="col">IDF1↑</th><th scope="col">MOTA↑</th><th scope="col">IDSW↓</th><th scope="col">Pair-F1↑</th><th scope="col">GIDF1↑</th><th scope="col">HOTA↑</th><th scope="col">IDF1↑</th><th scope="col">MOTA↑</th><th scope="col">IDSW↓</th><th scope="col">Pair-F1↑</th><th scope="col">GIDF1↑</th></tr>
</thead>
<tbody>
<tr><th scope="rowgroup" colspan="19">(a) Shared detections (DET)</th></tr>
<tr><th scope="row">CrossMOT [36]</th><td>32.37</td><td>40.65</td><td>−4.94</td><td>143</td><td>12.44</td><td>23.52</td><td>18.17</td><td>25.03</td><td>−1.58</td><td>847</td><td>4.12</td><td>12.79</td><td>54.17</td><td>61.47</td><td>61.40</td><td>2,352</td><td><ins>69.12</ins></td><td>50.99</td></tr>
<tr><th scope="row">GMT [14]</th><td>33.45</td><td>43.40</td><td>30.03</td><td><ins>47</ins></td><td>25.15</td><td>42.09</td><td><strong>35.88</strong></td><td><strong>51.66</strong></td><td><strong>42.26</strong></td><td><ins>226</ins></td><td>38.03</td><td><strong>50.33</strong></td><td><strong>64.24</strong></td><td><strong>76.56</strong></td><td><strong>73.82</strong></td><td>1,554</td><td><strong>72.24</strong></td><td><strong>67.75</strong></td></tr>
<tr><th scope="row">MvMHAT [4]</th><td>15.24</td><td>16.34</td><td>8.90</td><td>54</td><td>0.10</td><td>11.17</td><td>11.52</td><td>14.45</td><td>6.32</td><td><strong>189</strong></td><td>0</td><td>6.97</td><td>52.70</td><td>62.45</td><td>63.28</td><td><strong>950</strong></td><td>27.67</td><td>37.45</td></tr>
<tr><th scope="row">MvMHAT++ [13]</th><td>21.34</td><td>24.72</td><td>12.73</td><td><strong>26</strong></td><td>0.13</td><td>17.35</td><td>15.87</td><td>21.20</td><td>9.08</td><td>239</td><td>5.55</td><td>16.62</td><td><ins>54.91</ins></td><td><ins>67.18</ins></td><td>62.86</td><td><ins>1,212</ins></td><td>61.03</td><td><ins>58.45</ins></td></tr>
<tr><th scope="row">UMPN [15]</th><td>32.79</td><td>43.98</td><td>27.11</td><td>103</td><td>19.76</td><td>42.16</td><td>28.84</td><td>41.23</td><td>31.31</td><td>514</td><td>27.36</td><td>38.42</td><td>51.75</td><td>57.66</td><td>69.63</td><td>2,414</td><td>42.42</td><td>40.81</td></tr>
<tr><th scope="row">MV-GLMB-AB*</th><td>34.28</td><td>46.31</td><td><strong>35.81</strong></td><td>535</td><td>32.04</td><td>42.29</td><td>30.86</td><td><ins>42.39</ins></td><td><ins>38.95</ins></td><td>2,005</td><td>34.58</td><td><ins>40.68</ins></td><td>42.19</td><td>50.67</td><td>53.42</td><td>9,880</td><td>54.24</td><td>42.26</td></tr>
<tr><th scope="row">ReST [7]</th><td>35.67</td><td>44.52</td><td>−4.75</td><td>459</td><td>45.92</td><td>44.28</td><td>12.57</td><td>4.44</td><td>−26.06</td><td>8,051</td><td>0</td><td>0.85</td><td>36.29</td><td>33.90</td><td>41.32</td><td>40,401</td><td>42.40</td><td>20.48</td></tr>
<tr><th scope="row">Ours (no co-evolution)</th><td><ins>42.54</ins></td><td><ins>57.46</ins></td><td>30.16</td><td>255</td><td><ins>46.74</ins></td><td><ins>57.89</ins></td><td>31.03</td><td>39.21</td><td>29.48</td><td>2,649</td><td><ins>45.80</ins></td><td>37.14</td><td>53.83</td><td>59.50</td><td>71.58</td><td>2,456</td><td>67.82</td><td>51.10</td></tr>
<tr><th scope="row">Ours (full model)</th><td><strong>42.69</strong></td><td><strong>57.87</strong></td><td><ins>30.20</ins></td><td>237</td><td><strong>47.14</strong></td><td><strong>58.59</strong></td><td><ins>31.61</ins></td><td>40.42</td><td>30.11</td><td>2,569</td><td><strong>46</strong></td><td>38.54</td><td>54.82</td><td>61.39</td><td><ins>71.61</ins></td><td>2,410</td><td>67.80</td><td>52.96</td></tr>
</tbody>
<tbody>
<tr><th scope="rowgroup" colspan="19">(b) ChatGPT 6.3</th></tr>
<tr><th scope="row">CrossMOT [36]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">GMT [14]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">MvMHAT [4]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">MvMHAT++ [13]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">UMPN [15]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">MV-GLMB-AB*</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">ReST [7]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">Ours (no co-evolution)</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">Ours (full model)</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
</tbody>
<tbody>
<tr><th scope="rowgroup" colspan="19">(c) YOLO26</th></tr>
<tr><th scope="row">CrossMOT [36]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">GMT [14]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">MvMHAT [4]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">MvMHAT++ [13]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">UMPN [15]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">MV-GLMB-AB*</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">ReST [7]</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">Ours (no co-evolution)</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
<tr><th scope="row">Ours (full model)</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
</tbody>
<tbody>
<tr><th scope="rowgroup" colspan="19">(d) Ground-truth boxes (GT)</th></tr>
<tr><th scope="row">CrossMOT [36]</th><td>64.74</td><td>75.69</td><td>54</td><td>130</td><td>30.41</td><td>41.69</td><td>31.69</td><td>40.37</td><td>31.81</td><td>1,362</td><td>12.37</td><td>21.77</td><td>82.24</td><td>83.58</td><td>96.70</td><td>1,465</td><td>81.04</td><td>76.29</td></tr>
<tr><th scope="row">GMT [14]</th><td>54.16</td><td>55.04</td><td>47.56</td><td>157</td><td>51.08</td><td>51.71</td><td>77.32</td><td>79.25</td><td>79.96</td><td><ins>375</ins></td><td>80.60</td><td>79.16</td><td>80.60</td><td>79.73</td><td>90.11</td><td>1,547</td><td>79.56</td><td>73.34</td></tr>
<tr><th scope="row">MvMHAT [4]</th><td>59.08</td><td>62.96</td><td>60.83</td><td>187</td><td>0.05</td><td>16.30</td><td>26.17</td><td>31.52</td><td>18.67</td><td>1,174</td><td>0.01</td><td>11.47</td><td><ins>84.65</ins></td><td><ins>84.05</ins></td><td>98.79</td><td><strong>334</strong></td><td>34.76</td><td>50.65</td></tr>
<tr><th scope="row">MvMHAT++ [13]</th><td>63.42</td><td>72.79</td><td>67.07</td><td>224</td><td>2.84</td><td>19.90</td><td>41.98</td><td>55.92</td><td>46.67</td><td>1,134</td><td>34.45</td><td>44.70</td><td>83.17</td><td><strong>84.91</strong></td><td>97.80</td><td>1,088</td><td>76.14</td><td>74.79</td></tr>
<tr><th scope="row">UMPN [15]</th><td>94.51</td><td>94.11</td><td>97.36</td><td>115</td><td>91.60</td><td>91.64</td><td>90.23</td><td>87.88</td><td><strong>98.33</strong></td><td><strong>164</strong></td><td>81.98</td><td>80.42</td><td>79.37</td><td>74.47</td><td>97.34</td><td>2,749</td><td>54.30</td><td>59.27</td></tr>
<tr><th scope="row">MV-GLMB-AB*</th><td>64.53</td><td>67.77</td><td>74.92</td><td>833</td><td>66.37</td><td>64.43</td><td>63.87</td><td>65.32</td><td>73.36</td><td>2,228</td><td>67</td><td>64.26</td><td>56.86</td><td>57.52</td><td>68.93</td><td>11,437</td><td>66.64</td><td>51.36</td></tr>
<tr><th scope="row">ReST [7]</th><td>95.48</td><td>94.39</td><td>98.25</td><td>89</td><td><ins>99.95</ins></td><td>94.35</td><td>21.25</td><td>4.53</td><td>4.47</td><td>12,568</td><td>0</td><td>0.81</td><td>54.01</td><td>44.41</td><td>73.36</td><td>48,384</td><td>52.17</td><td>28.41</td></tr>
<tr><th scope="row">Ours (no co-evolution)</th><td><ins>99.39</ins></td><td><ins>99.47</ins></td><td><ins>99.62</ins></td><td><ins>19</ins></td><td><strong>100</strong></td><td><ins>99.41</ins></td><td><ins>90.65</ins></td><td><ins>88.47</ins></td><td>94.98</td><td>660</td><td><strong>93.56</strong></td><td><ins>87.33</ins></td><td>83.78</td><td>78.80</td><td><ins>99.63</ins></td><td>671</td><td><ins>86.67</ins></td><td><ins>76.45</ins></td></tr>
<tr><th scope="row">Ours (full model)</th><td><strong>99.48</strong></td><td><strong>99.56</strong></td><td><strong>99.71</strong></td><td><strong>15</strong></td><td><strong>100</strong></td><td><strong>99.51</strong></td><td><strong>91.47</strong></td><td><strong>89.58</strong></td><td><ins>95.33</ins></td><td>614</td><td><ins>93.43</ins></td><td><strong>88.46</strong></td><td><strong>84.97</strong></td><td>80.37</td><td><strong>99.65</strong></td><td><ins>636</ins></td><td><strong>86.83</strong></td><td><strong>78.24</strong></td></tr>
</tbody>
</table>
<p>A dash (—) indicates an unreported score. Bold and underlined values mark the best and second-best scores within each group.</p>
<p>DET uses shared detections with their original confidence scores. GT supplies 2D boxes without identity labels or cross-view correspondences. GIDF1 denotes global IDF1. IDSW counts identity switches.</p>
<p>Reference numbers follow the manuscript. * MV-GLMB-AB was adapted to the evaluation protocol.</p>

---

# GMVMOT test results

Ours (2D) and Ours (3D) were evaluated on the same test segments of 448 six-view sequences across 67 scene categories. GT uses ground-truth boxes without identity labels. DET uses YOLO26m detections.

All scores are percentages except IDSW, which counts identity switches. Higher scores are better for ↑ and lower counts are better for ↓.

## Overall results

| Tracker | Input | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | Global IDF1 ↑ |
|---|---|---:|---:|---:|---:|---:|---:|
| Ours (2D) | [GT](#2d-tracking-with-gt) | 85.80 | 82.19 | 96.55 | 660,329 | 67.75 | 62.22 |
| Ours (2D) | [DET](#2d-tracking-with-det) | 69.00 | 69.77 | 83.56 | 1,029,575 | 57.31 | 48.69 |
| Ours (3D) | [GT](#3d-tracking-with-gt) | 90.73 | 91.14 | 93.21 | 169,306 | 96.39 | 90.33 |
| Ours (3D) | [DET](#3d-tracking-with-det) | 76.11 | 83.58 | 81.10 | 415,958 | 86.58 | 79.22 |

Select a GT or DET link above to jump to the corresponding category table.

### Complete CSV tables

- [All 67 scene categories](categories.csv) · 268 rows across four settings
- [All 448 sequences](sequences.csv) · 1,792 rows with inclusive test frame ranges and camera layout codes where available

### How scores are combined

HOTA and IDF1 are averaged across the six cameras in each sequence, then across sequences. MOTA uses pooled error and ground-truth counts. IDSW is summed. Pair-F1 pools simultaneous cross-view matches. Global IDF1 uses one identity assignment across cameras and frames per test segment before pooling counts.

## 2D tracking with GT

| Scene category | Seqs. | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | Global IDF1 ↑ |
|---|---:|---:|---:|---:|---:|---:|---:|
| M001 · Tennis balls | 8 | 98.22 | 97.73 | 99.60 | 1,484 | 96.59 | 94.42 |
| M002 · Billiards | 12 | 94.14 | 92.43 | 99.18 | 2,018 | 92.79 | 89.76 |
| M003 · Balloon release | 11 | 96.20 | 95.40 | 99.86 | 572 | 0.00 | 23.09 |
| M004 · Fish schools | 20 | 87.99 | 83.95 | 99.21 | 4,202 | 7.32 | 19.03 |
| M005 · Bees at a hive | 10 | 81.37 | 76.81 | 96.59 | 7,381 | 57.31 | 59.85 |
| M006 · Baggage claim | 11 | 77.86 | 70.18 | 98.16 | 2,532 | 15.57 | 26.51 |
| M007 · Urban traffic | 32 | 92.79 | 90.19 | 99.53 | 11,087 | 20.88 | 39.10 |
| M008 · Warehouse robots | 11 | 92.97 | 90.39 | 99.59 | 677 | 76.31 | 57.33 |
| M009 · Falling leaves | 16 | 90.51 | 87.01 | 98.91 | 6,842 | 73.94 | 68.81 |
| M010 · Balls in a wind tunnel | 9 | 72.33 | 65.50 | 94.84 | 19,653 | 3.23 | 14.80 |
| M011 · Flocks of birds | 12 | 75.94 | 69.78 | 91.35 | 20,099 | 40.60 | 37.36 |
| M012 · Ball exchange | 8 | 32.03 | 22.98 | 53.24 | 21,735 | 0.00 | 8.23 |
| M013 · Underwater bubbles | 8 | 45.03 | 29.86 | 34.91 | 129,843 | 6.71 | 17.21 |
| M014 · Jellyfish | 11 | 87.07 | 82.76 | 98.60 | 4,191 | 3.64 | 18.61 |
| M015 · Dance rehearsal | 6 | 97.12 | 95.87 | 99.88 | 194 | 98.70 | 96.96 |
| M016 · Short-track speed skating | 8 | 97.45 | 96.72 | 99.92 | 46 | 99.98 | 93.23 |
| M017 · Pedestrians in open spaces | 24 | 97.49 | 96.94 | 99.79 | 7,138 | 97.11 | 95.24 |
| M018 · Station crowds | 16 | 98.19 | 97.68 | 99.95 | 742 | 99.08 | 97.81 |
| M019 · Basketball | 8 | 90.18 | 86.27 | 97.94 | 2,193 | 95.24 | 81.26 |
| M020 · Volleyball | 8 | 92.03 | 88.35 | 96.98 | 3,667 | 95.07 | 82.93 |
| M021 · Marbles in clear tubes | 3 | 73.60 | 65.02 | 96.24 | 2,566 | 1.51 | 16.15 |
| M023 · Pinball | 8 | 26.89 | 17.80 | 32.40 | 40,850 | 97.93 | 10.76 |
| M025 · Car racing | 16 | 87.45 | 85.13 | 97.47 | 5,639 | 27.13 | 40.29 |
| M026 · Synchronized skating | 3 | 96.57 | 95.80 | 99.19 | 279 | 97.27 | 94.47 |
| M027 · Kites on the coast | 3 | 99.11 | 98.74 | 99.90 | 40 | 0.00 | 17.52 |
| M028 · Rotating pendulum array | 3 | 85.63 | 80.30 | 98.49 | 570 | 0.31 | 16.75 |
| M029 · Riverside skating | 3 | 97.36 | 96.66 | 99.73 | 81 | 98.12 | 95.80 |
| M030 · Coastal cycling | 3 | 90.96 | 88.35 | 99.45 | 235 | 42.80 | 39.39 |
| M031 · Seaside Ferris wheel | 3 | 96.94 | 95.56 | 99.66 | 289 | 0.99 | 20.32 |
| M032 · Raindrops on glass | 4 | 81.72 | 76.04 | 98.95 | 2,645 | 6.41 | 21.95 |
| M033 · Carousel | 3 | 76.98 | 70.89 | 98.02 | 1,189 | 0.13 | 16.49 |
| M034 · Penguins coming ashore | 3 | 88.66 | 84.13 | 99.52 | 303 | 44.17 | 52.39 |
| M035 · Hot air balloons | 3 | 98.76 | 98.57 | 99.90 | 62 | 0.00 | 16.92 |
| M036 · Floating balls | 4 | 86.11 | 82.27 | 98.67 | 1,737 | 68.86 | 70.85 |
| M037 · Lottery draw | 8 | 30.88 | 22.36 | 31.38 | 264,916 | 3.29 | 3.29 |
| M038 · Surfing | 8 | 66.98 | 58.73 | 95.88 | 7,493 | 59.06 | 31.88 |
| M039 · Automated foosball | 8 | 97.17 | 95.96 | 98.77 | 2,428 | 99.65 | 95.20 |
| M040 · Shopping street crowds | 10 | 95.54 | 94.50 | 99.74 | 4,054 | 96.65 | 90.76 |
| M041 · Stadium exit | 5 | 94.49 | 93.24 | 99.02 | 4,024 | 88.81 | 89.78 |
| M042 · Football | 8 | 97.10 | 95.60 | 99.00 | 2,875 | 99.15 | 92.98 |
| M043 · Aerobatic formation | 8 | 99.30 | 98.98 | 99.95 | 88 | 0.00 | 20.18 |
| M044 · Sailing regatta | 8 | 84.86 | 80.56 | 98.04 | 7,773 | 16.38 | 29.59 |
| M045 · Wildebeest river crossing | 6 | 72.80 | 64.73 | 95.78 | 14,409 | 12.96 | 25.53 |
| M046 · Drone formation | 11 | 93.99 | 92.93 | 97.85 | 17,413 | 0.00 | 18.41 |
| M047 · Sheep herding | 8 | 98.87 | 98.44 | 99.92 | 581 | 99.70 | 98.08 |
| M048 · Wingsuit flight | 8 | 98.68 | 98.02 | 99.92 | 79 | 0.00 | 21.30 |
| M049 · Cells in solution | 2 | 98.44 | 97.67 | 99.85 | 37 | 10.24 | 33.78 |
| M050 · Fireworks | 2 | 85.19 | 77.86 | 78.71 | 10,892 | 0.00 | 19.45 |
| M051 · Trail runners crossing a stream | 2 | 57.77 | 46.56 | 91.05 | 11,375 | 21.20 | 21.91 |
| M052 · Bumper cars | 2 | 89.53 | 85.71 | 99.33 | 207 | 83.96 | 80.64 |
| M053 · Canoe slalom | 2 | 59.74 | 48.76 | 95.60 | 1,168 | 50.09 | 31.80 |
| M054 · Indoor swimming relay | 2 | 87.48 | 82.87 | 98.37 | 446 | 25.47 | 34.63 |
| M055 · Speed climbing relay | 2 | 92.84 | 90.39 | 99.35 | 120 | 66.74 | 60.39 |
| M056 · Dog agility | 2 | 65.89 | 54.76 | 97.56 | 494 | 94.71 | 52.12 |
| M057 · Flying trapeze | 2 | 94.53 | 91.70 | 99.32 | 101 | 0.01 | 18.09 |
| M058 · Underwater rugby | 2 | 92.84 | 90.21 | 99.50 | 221 | 0.28 | 17.75 |
| M059 · Freeski big air | 2 | 72.20 | 63.45 | 96.56 | 434 | 27.05 | 27.86 |
| M061 · Shipwreck diving | 2 | 97.67 | 96.82 | 99.74 | 55 | 0.00 | 20.61 |
| M062 · Aerial disc relay | 2 | 80.39 | 72.91 | 94.34 | 1,551 | 1.09 | 18.48 |
| M063 · Group skydiving | 2 | 99.21 | 98.72 | 99.93 | 9 | 0.00 | 18.70 |
| M064 · Stunt motorcycles | 2 | 86.17 | 81.03 | 97.83 | 197 | 1.74 | 19.49 |
| M065 · Tug of war | 2 | 99.41 | 99.17 | 99.91 | 18 | 97.97 | 97.94 |
| M068 · Binary star slingshot | 2 | 71.01 | 61.48 | 95.53 | 2,695 | 23.25 | 26.61 |
| M069 · Magnetic bead chains | 2 | 86.58 | 83.37 | 98.45 | 913 | 0.06 | 18.30 |
| M070 · Gibbons in the rainforest | 2 | 96.25 | 95.28 | 99.36 | 88 | 0.27 | 19.95 |
| M071 · Marching band | 1 | 98.53 | 98.08 | 99.65 | 40 | 98.11 | 98.16 |
| M072 · BMX bowl riding | 2 | 56.57 | 42.88 | 96.68 | 354 | 57.30 | 34.57 |

[Back to overall results](#overall-results)

## 2D tracking with DET

| Scene category | Seqs. | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | Global IDF1 ↑ |
|---|---:|---:|---:|---:|---:|---:|---:|
| M001 · Tennis balls | 8 | 87.45 | 93.12 | 85.40 | 2,223 | 85.10 | 88.29 |
| M002 · Billiards | 12 | 91.12 | 91.59 | 97.66 | 2,123 | 91.26 | 88.80 |
| M003 · Balloon release | 11 | 73.37 | 75.78 | 82.37 | 5,827 | 0.00 | 21.31 |
| M004 · Fish schools | 20 | 59.09 | 58.54 | 83.31 | 16,887 | 6.31 | 13.29 |
| M005 · Bees at a hive | 10 | 65.68 | 66.27 | 86.17 | 11,206 | 45.48 | 44.06 |
| M006 · Baggage claim | 11 | 73.11 | 68.17 | 95.07 | 2,908 | 15.58 | 26.13 |
| M007 · Urban traffic | 32 | 75.82 | 76.95 | 86.03 | 50,433 | 18.09 | 26.46 |
| M008 · Warehouse robots | 11 | 83.78 | 85.05 | 92.86 | 1,303 | 70.13 | 53.95 |
| M009 · Falling leaves | 16 | 69.75 | 74.88 | 82.66 | 14,333 | 61.78 | 59.67 |
| M010 · Balls in a wind tunnel | 9 | 60.10 | 55.88 | 76.71 | 30,158 | 2.51 | 10.75 |
| M011 · Flocks of birds | 12 | 59.29 | 57.23 | 85.55 | 14,310 | 37.71 | 31.84 |
| M012 · Ball exchange | 8 | 31.22 | 23.97 | 51.63 | 21,184 | 0.00 | 9.70 |
| M013 · Underwater bubbles | 8 | 38.77 | 29.43 | 31.46 | 122,414 | 5.54 | 15.91 |
| M014 · Jellyfish | 11 | 57.15 | 57.64 | 80.68 | 11,569 | 3.07 | 11.73 |
| M015 · Dance rehearsal | 6 | 86.22 | 89.74 | 93.67 | 1,155 | 94.21 | 92.04 |
| M016 · Short-track speed skating | 8 | 87.44 | 94.13 | 96.99 | 360 | 97.69 | 91.94 |
| M017 · Pedestrians in open spaces | 24 | 73.37 | 80.20 | 83.17 | 119,686 | 81.04 | 68.41 |
| M018 · Station crowds | 16 | 73.71 | 78.26 | 88.00 | 28,456 | 85.11 | 79.64 |
| M019 · Basketball | 8 | 82.09 | 85.22 | 90.90 | 2,184 | 90.72 | 83.21 |
| M020 · Volleyball | 8 | 85.75 | 84.91 | 91.77 | 3,733 | 90.19 | 76.33 |
| M021 · Marbles in clear tubes | 3 | 60.63 | 54.52 | 87.70 | 3,196 | 1.23 | 14.45 |
| M023 · Pinball | 8 | 25.62 | 17.42 | 30.56 | 40,172 | 95.51 | 10.69 |
| M025 · Car racing | 16 | 65.27 | 66.63 | 80.76 | 10,039 | 23.15 | 34.65 |
| M026 · Synchronized skating | 3 | 88.93 | 92.47 | 91.43 | 298 | 92.34 | 90.50 |
| M027 · Kites on the coast | 3 | 81.78 | 80.63 | 93.14 | 474 | 0.00 | 17.44 |
| M028 · Rotating pendulum array | 3 | 79.00 | 73.41 | 95.67 | 791 | 0.34 | 15.93 |
| M029 · Riverside skating | 3 | 87.41 | 92.12 | 91.95 | 554 | 90.67 | 91.42 |
| M030 · Coastal cycling | 3 | 75.83 | 76.09 | 90.01 | 756 | 36.86 | 38.16 |
| M031 · Seaside Ferris wheel | 3 | 85.38 | 85.63 | 95.39 | 769 | 0.86 | 19.85 |
| M032 · Raindrops on glass | 4 | 73.01 | 70.78 | 98.10 | 3,222 | 6.40 | 21.50 |
| M033 · Carousel | 3 | 43.89 | 39.86 | 71.56 | 3,141 | 0.07 | 10.33 |
| M034 · Penguins coming ashore | 3 | 74.65 | 72.26 | 92.36 | 984 | 38.86 | 45.63 |
| M035 · Hot air balloons | 3 | 82.62 | 81.57 | 91.81 | 468 | 0.00 | 17.05 |
| M036 · Floating balls | 4 | 72.42 | 72.33 | 83.06 | 2,918 | 57.50 | 63.23 |
| M037 · Lottery draw | 8 | 21.77 | 15.54 | 22.09 | 253,113 | 2.95 | 2.62 |
| M038 · Surfing | 8 | 54.82 | 55.63 | 88.92 | 9,364 | 56.42 | 32.66 |
| M039 · Automated foosball | 8 | 90.90 | 93.47 | 95.27 | 2,842 | 96.35 | 92.83 |
| M040 · Shopping street crowds | 10 | 65.34 | 68.57 | 80.46 | 75,069 | 67.15 | 50.85 |
| M041 · Stadium exit | 5 | 65.00 | 74.12 | 78.23 | 24,592 | 67.36 | 69.08 |
| M042 · Football | 8 | 83.65 | 94.72 | 94.36 | 1,587 | 96.04 | 93.14 |
| M043 · Aerobatic formation | 8 | 80.11 | 79.76 | 92.13 | 3,033 | 0.00 | 18.36 |
| M044 · Sailing regatta | 8 | 50.68 | 45.82 | 77.22 | 39,137 | 23.27 | 19.90 |
| M045 · Wildebeest river crossing | 6 | 51.83 | 50.07 | 79.02 | 26,651 | 11.04 | 21.68 |
| M046 · Drone formation | 11 | 70.28 | 74.08 | 92.66 | 24,668 | 0.00 | 14.90 |
| M047 · Sheep herding | 8 | 88.90 | 94.33 | 95.28 | 3,498 | 95.63 | 93.39 |
| M048 · Wingsuit flight | 8 | 84.77 | 84.74 | 93.50 | 1,342 | 0.00 | 20.76 |
| M049 · Cells in solution | 2 | 91.33 | 93.02 | 94.83 | 191 | 10.01 | 33.25 |
| M050 · Fireworks | 2 | 51.62 | 59.07 | 47.11 | 7,763 | 0.00 | 18.79 |
| M051 · Trail runners crossing a stream | 2 | 41.33 | 36.51 | 80.98 | 11,492 | 18.36 | 18.75 |
| M052 · Bumper cars | 2 | 80.82 | 80.05 | 94.58 | 475 | 78.56 | 75.76 |
| M053 · Canoe slalom | 2 | 46.10 | 39.50 | 85.46 | 1,877 | 53.85 | 30.67 |
| M054 · Indoor swimming relay | 2 | 47.77 | 49.30 | 76.22 | 1,363 | 17.47 | 22.76 |
| M055 · Speed climbing relay | 2 | 81.62 | 85.52 | 92.23 | 196 | 60.37 | 58.01 |
| M056 · Dog agility | 2 | 55.41 | 51.68 | 88.84 | 623 | 88.59 | 50.68 |
| M057 · Flying trapeze | 2 | 67.74 | 68.93 | 88.40 | 297 | 0.01 | 17.23 |
| M058 · Underwater rugby | 2 | 48.91 | 44.57 | 79.43 | 1,463 | 0.22 | 12.77 |
| M059 · Freeski big air | 2 | 62.04 | 56.28 | 91.12 | 522 | 26.28 | 24.67 |
| M061 · Shipwreck diving | 2 | 53.15 | 56.60 | 69.85 | 477 | 0.00 | 18.09 |
| M062 · Aerial disc relay | 2 | 63.27 | 59.52 | 77.86 | 1,611 | 1.03 | 17.19 |
| M063 · Group skydiving | 2 | 81.03 | 81.04 | 89.60 | 151 | 0.00 | 17.86 |
| M064 · Stunt motorcycles | 2 | 70.35 | 72.42 | 91.32 | 247 | 0.86 | 19.31 |
| M065 · Tug of war | 2 | 92.33 | 95.49 | 94.70 | 89 | 92.37 | 95.60 |
| M068 · Binary star slingshot | 2 | 64.60 | 60.68 | 92.20 | 3,030 | 22.63 | 26.51 |
| M069 · Magnetic bead chains | 2 | 69.98 | 67.10 | 90.82 | 1,793 | 0.05 | 16.54 |
| M070 · Gibbons in the rainforest | 2 | 55.35 | 58.07 | 77.93 | 369 | 0.12 | 16.95 |
| M071 · Marching band | 1 | 94.07 | 96.51 | 95.31 | 29 | 95.62 | 96.34 |
| M072 · BMX bowl riding | 2 | 52.13 | 41.59 | 92.51 | 387 | 56.19 | 34.69 |

[Back to overall results](#overall-results)

## 3D tracking with GT

| Scene category | Seqs. | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | Global IDF1 ↑ |
|---|---:|---:|---:|---:|---:|---:|---:|
| M001 · Tennis balls | 8 | 95.32 | 94.27 | 93.11 | 10,065 | 99.27 | 89.78 |
| M002 · Billiards | 12 | 93.11 | 91.13 | 96.49 | 4,838 | 98.89 | 92.98 |
| M003 · Balloon release | 11 | 82.94 | 85.73 | 86.56 | 2,858 | 89.75 | 83.22 |
| M004 · Fish schools | 20 | 87.13 | 87.98 | 90.94 | 4,811 | 93.31 | 84.93 |
| M005 · Bees at a hive | 10 | 90.43 | 91.07 | 88.57 | 4,065 | 96.43 | 85.30 |
| M006 · Baggage claim | 11 | 89.33 | 90.32 | 94.56 | 306 | 94.95 | 84.93 |
| M007 · Urban traffic | 32 | 93.38 | 94.51 | 93.14 | 777 | 99.23 | 95.24 |
| M008 · Warehouse robots | 11 | 88.71 | 90.20 | 86.39 | 443 | 93.82 | 76.29 |
| M009 · Falling leaves | 16 | 96.59 | 97.28 | 97.88 | 582 | 98.91 | 98.46 |
| M010 · Balls in a wind tunnel | 9 | 78.50 | 78.45 | 83.42 | 12,935 | 91.10 | 57.94 |
| M011 · Flocks of birds | 12 | 94.60 | 93.74 | 97.18 | 2,451 | 98.73 | 92.77 |
| M012 · Ball exchange | 8 | 95.88 | 95.39 | 98.48 | 399 | 99.46 | 90.90 |
| M013 · Underwater bubbles | 8 | 97.88 | 98.31 | 98.07 | 1,387 | 99.62 | 98.62 |
| M014 · Jellyfish | 11 | 89.66 | 91.34 | 90.24 | 1,517 | 90.29 | 87.68 |
| M015 · Dance rehearsal | 6 | 91.90 | 92.13 | 94.53 | 227 | 97.34 | 95.14 |
| M016 · Short-track speed skating | 8 | 94.58 | 93.91 | 98.63 | 56 | 99.34 | 89.27 |
| M017 · Pedestrians in open spaces | 24 | 94.34 | 95.53 | 95.67 | 8,783 | 97.26 | 94.97 |
| M018 · Station crowds | 16 | 85.44 | 86.98 | 93.07 | 3,631 | 96.59 | 91.81 |
| M019 · Basketball | 8 | 92.55 | 91.78 | 95.65 | 2,111 | 97.81 | 92.04 |
| M020 · Volleyball | 8 | 96.12 | 95.39 | 94.62 | 1,999 | 98.35 | 93.55 |
| M021 · Marbles in clear tubes | 3 | 99.25 | 99.62 | 98.87 | 24 | 99.23 | 99.43 |
| M023 · Pinball | 8 | 40.35 | 32.26 | 52.19 | 26,446 | 99.20 | 15.68 |
| M025 · Car racing | 16 | 90.69 | 91.55 | 97.53 | 401 | 97.98 | 97.81 |
| M026 · Synchronized skating | 3 | 91.22 | 92.93 | 90.71 | 146 | 93.65 | 90.74 |
| M027 · Kites on the coast | 3 | 99.52 | 99.73 | 99.12 | 6 | 99.06 | 99.56 |
| M028 · Rotating pendulum array | 3 | 99.57 | 99.78 | 99.33 | 12 | 99.72 | 99.67 |
| M029 · Riverside skating | 3 | 96.77 | 97.89 | 96.03 | 51 | 96.75 | 97.45 |
| M030 · Coastal cycling | 3 | 94.44 | 96.61 | 93.75 | 97 | 95.68 | 96.59 |
| M031 · Seaside Ferris wheel | 3 | 95.77 | 96.48 | 96.78 | 63 | 97.29 | 96.34 |
| M032 · Raindrops on glass | 4 | 96.79 | 95.08 | 100.00 | 0 | 100.00 | 96.38 |
| M033 · Carousel | 3 | 78.48 | 80.72 | 79.36 | 1,930 | 83.79 | 75.44 |
| M034 · Penguins coming ashore | 3 | 97.88 | 98.05 | 98.12 | 14 | 98.13 | 98.51 |
| M035 · Hot air balloons | 3 | 96.13 | 97.80 | 95.70 | 62 | 97.65 | 97.57 |
| M036 · Floating balls | 4 | 74.51 | 76.03 | 78.66 | 1,254 | 56.21 | 68.35 |
| M037 · Lottery draw | 8 | 54.96 | 50.09 | 87.59 | 33,610 | 97.22 | 31.17 |
| M038 · Surfing | 8 | 98.39 | 98.45 | 98.51 | 139 | 99.69 | 97.29 |
| M039 · Automated foosball | 8 | 97.70 | 97.38 | 98.30 | 2,117 | 99.38 | 97.21 |
| M040 · Shopping street crowds | 10 | 83.63 | 86.06 | 84.16 | 12,343 | 89.23 | 78.40 |
| M041 · Stadium exit | 5 | 86.00 | 87.08 | 87.57 | 12,178 | 88.52 | 85.71 |
| M042 · Football | 8 | 97.76 | 96.94 | 98.17 | 2,946 | 99.54 | 96.47 |
| M043 · Aerobatic formation | 8 | 97.09 | 97.64 | 98.06 | 170 | 98.07 | 98.13 |
| M044 · Sailing regatta | 8 | 93.72 | 95.45 | 98.25 | 351 | 97.23 | 98.72 |
| M045 · Wildebeest river crossing | 6 | 88.27 | 90.06 | 93.02 | 2,239 | 95.70 | 92.45 |
| M046 · Drone formation | 11 | 99.06 | 99.36 | 98.90 | 218 | 98.97 | 98.88 |
| M047 · Sheep herding | 8 | 97.52 | 98.32 | 98.42 | 145 | 99.02 | 98.91 |
| M048 · Wingsuit flight | 8 | 95.12 | 95.32 | 95.17 | 1,137 | 98.23 | 95.44 |
| M049 · Cells in solution | 2 | 88.91 | 91.79 | 89.17 | 48 | 93.48 | 93.07 |
| M050 · Fireworks | 2 | 91.35 | 88.71 | 88.57 | 4,718 | 99.53 | 89.49 |
| M051 · Trail runners crossing a stream | 2 | 89.85 | 92.16 | 90.43 | 672 | 96.03 | 93.09 |
| M052 · Bumper cars | 2 | 97.72 | 98.68 | 98.24 | 13 | 98.16 | 99.10 |
| M053 · Canoe slalom | 2 | 96.77 | 97.61 | 98.21 | 2 | 98.62 | 98.80 |
| M054 · Indoor swimming relay | 2 | 98.23 | 98.33 | 98.03 | 15 | 98.42 | 98.31 |
| M055 · Speed climbing relay | 2 | 95.23 | 96.75 | 97.21 | 8 | 97.55 | 98.48 |
| M056 · Dog agility | 2 | 95.35 | 95.53 | 97.93 | 27 | 99.36 | 95.32 |
| M057 · Flying trapeze | 2 | 98.69 | 99.29 | 98.91 | 8 | 98.95 | 99.45 |
| M058 · Underwater rugby | 2 | 75.79 | 76.27 | 78.94 | 340 | 72.26 | 79.20 |
| M059 · Freeski big air | 2 | 97.42 | 98.05 | 98.61 | 4 | 98.92 | 99.29 |
| M061 · Shipwreck diving | 2 | 97.13 | 98.41 | 97.27 | 14 | 98.38 | 98.46 |
| M062 · Aerial disc relay | 2 | 89.44 | 87.99 | 95.15 | 669 | 98.13 | 88.74 |
| M063 · Group skydiving | 2 | 91.65 | 94.02 | 92.13 | 28 | 93.20 | 95.22 |
| M064 · Stunt motorcycles | 2 | 95.55 | 97.44 | 96.12 | 16 | 97.27 | 97.98 |
| M065 · Tug of war | 2 | 93.00 | 94.39 | 93.30 | 5 | 94.99 | 95.72 |
| M068 · Binary star slingshot | 2 | 98.89 | 99.38 | 99.11 | 9 | 99.45 | 99.54 |
| M069 · Magnetic bead chains | 2 | 92.15 | 94.32 | 93.77 | 321 | 95.87 | 94.96 |
| M070 · Gibbons in the rainforest | 2 | 94.63 | 95.96 | 96.45 | 32 | 97.09 | 96.76 |
| M071 · Marching band | 1 | 93.40 | 95.51 | 92.14 | 5 | 93.49 | 95.79 |
| M072 · BMX bowl riding | 2 | 95.15 | 96.75 | 96.86 | 12 | 97.50 | 97.93 |

[Back to overall results](#overall-results)

## 3D tracking with DET

| Scene category | Seqs. | HOTA ↑ | IDF1 ↑ | MOTA ↑ | IDSW ↓ | Pair-F1 ↑ | Global IDF1 ↑ |
|---|---:|---:|---:|---:|---:|---:|---:|
| M001 · Tennis balls | 8 | 85.21 | 90.11 | 81.25 | 12,840 | 88.55 | 85.14 |
| M002 · Billiards | 12 | 90.85 | 91.33 | 95.41 | 4,051 | 97.95 | 91.96 |
| M003 · Balloon release | 11 | 64.11 | 71.89 | 67.53 | 8,487 | 72.61 | 66.31 |
| M004 · Fish schools | 20 | 64.80 | 72.44 | 75.03 | 11,898 | 80.26 | 68.02 |
| M005 · Bees at a hive | 10 | 79.28 | 87.33 | 83.03 | 3,740 | 92.07 | 81.65 |
| M006 · Baggage claim | 11 | 87.05 | 90.09 | 93.92 | 352 | 94.45 | 84.68 |
| M007 · Urban traffic | 32 | 82.90 | 90.28 | 85.77 | 5,592 | 92.60 | 83.01 |
| M008 · Warehouse robots | 11 | 82.05 | 87.05 | 82.28 | 603 | 89.81 | 72.94 |
| M009 · Falling leaves | 16 | 75.60 | 87.12 | 82.14 | 4,550 | 84.76 | 86.49 |
| M010 · Balls in a wind tunnel | 9 | 61.83 | 63.82 | 60.62 | 26,431 | 70.21 | 40.02 |
| M011 · Flocks of birds | 12 | 80.52 | 89.87 | 90.82 | 2,882 | 93.57 | 88.38 |
| M012 · Ball exchange | 8 | 85.28 | 87.49 | 94.64 | 777 | 96.90 | 83.49 |
| M013 · Underwater bubbles | 8 | 81.71 | 94.00 | 90.31 | 2,098 | 93.36 | 93.34 |
| M014 · Jellyfish | 11 | 64.48 | 75.89 | 70.36 | 7,541 | 73.53 | 68.44 |
| M015 · Dance rehearsal | 6 | 81.44 | 87.29 | 89.19 | 807 | 92.94 | 91.39 |
| M016 · Short-track speed skating | 8 | 85.47 | 92.59 | 97.25 | 78 | 98.49 | 88.61 |
| M017 · Pedestrians in open spaces | 24 | 72.57 | 84.55 | 80.49 | 56,715 | 85.35 | 78.58 |
| M018 · Station crowds | 16 | 65.04 | 74.22 | 79.37 | 18,999 | 84.97 | 82.19 |
| M019 · Basketball | 8 | 82.66 | 89.12 | 89.69 | 1,480 | 93.28 | 89.75 |
| M020 · Volleyball | 8 | 91.59 | 94.25 | 92.28 | 1,768 | 96.09 | 92.09 |
| M021 · Marbles in clear tubes | 3 | 88.44 | 95.41 | 91.32 | 156 | 93.39 | 94.61 |
| M023 · Pinball | 8 | 38.40 | 32.06 | 50.86 | 26,057 | 97.67 | 15.57 |
| M025 · Car racing | 16 | 67.64 | 77.31 | 76.97 | 2,414 | 83.43 | 84.10 |
| M026 · Synchronized skating | 3 | 83.58 | 89.04 | 85.49 | 196 | 89.96 | 87.33 |
| M027 · Kites on the coast | 3 | 90.62 | 96.74 | 92.57 | 89 | 94.37 | 96.10 |
| M028 · Rotating pendulum array | 3 | 96.29 | 98.69 | 96.57 | 34 | 97.90 | 98.25 |
| M029 · Riverside skating | 3 | 85.06 | 93.24 | 89.70 | 197 | 91.93 | 93.52 |
| M030 · Coastal cycling | 3 | 72.92 | 82.38 | 76.59 | 467 | 81.99 | 84.22 |
| M031 · Seaside Ferris wheel | 3 | 91.14 | 95.39 | 95.69 | 115 | 96.96 | 94.86 |
| M032 · Raindrops on glass | 4 | 90.77 | 95.02 | 99.87 | 0 | 99.90 | 96.32 |
| M033 · Carousel | 3 | 49.39 | 57.68 | 49.95 | 4,550 | 54.19 | 50.79 |
| M034 · Penguins coming ashore | 3 | 89.77 | 95.61 | 94.32 | 81 | 95.36 | 95.87 |
| M035 · Hot air balloons | 3 | 79.77 | 87.31 | 78.96 | 445 | 83.51 | 86.55 |
| M036 · Floating balls | 4 | 66.17 | 69.53 | 69.02 | 2,517 | 53.06 | 65.19 |
| M037 · Lottery draw | 8 | 32.05 | 28.35 | 57.25 | 87,543 | 82.93 | 16.72 |
| M038 · Surfing | 8 | 80.25 | 94.09 | 93.68 | 224 | 96.14 | 93.65 |
| M039 · Automated foosball | 8 | 92.99 | 96.55 | 96.73 | 1,876 | 98.17 | 96.87 |
| M040 · Shopping street crowds | 10 | 58.10 | 66.44 | 65.91 | 56,541 | 67.36 | 55.07 |
| M041 · Stadium exit | 5 | 58.07 | 69.22 | 66.96 | 33,966 | 71.48 | 66.28 |
| M042 · Football | 8 | 84.42 | 96.48 | 94.55 | 841 | 96.82 | 96.16 |
| M043 · Aerobatic formation | 8 | 87.37 | 93.70 | 91.33 | 809 | 93.00 | 93.76 |
| M044 · Sailing regatta | 8 | 72.32 | 84.74 | 83.31 | 4,764 | 84.19 | 87.33 |
| M045 · Wildebeest river crossing | 6 | 64.10 | 76.05 | 78.51 | 8,283 | 83.87 | 81.71 |
| M046 · Drone formation | 11 | 83.51 | 96.23 | 93.10 | 2,332 | 94.79 | 95.83 |
| M047 · Sheep herding | 8 | 89.85 | 97.00 | 96.72 | 646 | 97.66 | 97.92 |
| M048 · Wingsuit flight | 8 | 84.53 | 87.26 | 85.54 | 4,062 | 93.30 | 83.44 |
| M049 · Cells in solution | 2 | 83.15 | 89.16 | 83.49 | 86 | 88.49 | 89.68 |
| M050 · Fireworks | 2 | 63.66 | 81.40 | 64.29 | 247 | 67.91 | 79.11 |
| M051 · Trail runners crossing a stream | 2 | 66.58 | 79.17 | 76.85 | 1,373 | 86.62 | 84.30 |
| M052 · Bumper cars | 2 | 91.72 | 96.50 | 95.48 | 52 | 96.70 | 96.91 |
| M053 · Canoe slalom | 2 | 83.70 | 95.39 | 94.37 | 32 | 95.91 | 97.07 |
| M054 · Indoor swimming relay | 2 | 71.18 | 89.48 | 84.13 | 105 | 87.28 | 91.02 |
| M055 · Speed climbing relay | 2 | 84.86 | 93.19 | 92.05 | 32 | 93.16 | 95.16 |
| M056 · Dog agility | 2 | 77.48 | 84.98 | 91.71 | 76 | 94.80 | 85.56 |
| M057 · Flying trapeze | 2 | 82.64 | 94.51 | 89.62 | 40 | 90.87 | 94.50 |
| M058 · Underwater rugby | 2 | 56.15 | 64.21 | 63.45 | 822 | 59.44 | 65.75 |
| M059 · Freeski big air | 2 | 90.90 | 95.30 | 96.57 | 15 | 98.00 | 96.64 |
| M061 · Shipwreck diving | 2 | 62.65 | 78.34 | 68.24 | 206 | 73.53 | 77.35 |
| M062 · Aerial disc relay | 2 | 75.89 | 81.13 | 77.42 | 986 | 85.16 | 81.55 |
| M063 · Group skydiving | 2 | 81.18 | 87.53 | 83.83 | 55 | 86.60 | 88.84 |
| M064 · Stunt motorcycles | 2 | 83.99 | 95.81 | 92.28 | 32 | 93.72 | 96.00 |
| M065 · Tug of war | 2 | 88.37 | 93.88 | 91.28 | 4 | 93.88 | 95.36 |
| M068 · Binary star slingshot | 2 | 89.39 | 97.91 | 95.96 | 69 | 96.98 | 97.93 |
| M069 · Magnetic bead chains | 2 | 79.48 | 86.53 | 83.83 | 731 | 88.20 | 86.81 |
| M070 · Gibbons in the rainforest | 2 | 66.96 | 80.73 | 78.67 | 84 | 80.47 | 82.56 |
| M071 · Marching band | 1 | 91.83 | 95.66 | 92.21 | 0 | 93.57 | 95.95 |
| M072 · BMX bowl riding | 2 | 89.10 | 95.98 | 94.79 | 17 | 95.98 | 97.14 |

[Back to overall results](#overall-results)
