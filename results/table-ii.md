# Table II · Multi-View 2D Tracking · Compact view

Detectors appear in order of increasing mean F1 across the three datasets. Each header reports box F1 at IoU ≥ 0.50 for that dataset. GT is the reference input. A dash (—) marks an unreported score.

## WILDTRACK

<table>
<thead>
  <tr>
    <th rowspan="2" align="left">Method</th>
    <th colspan="6" align="center">ChatGPT 6.3 · Box F1 57.87%</th>
    <th colspan="6" align="center">Pretrained YOLO11m · Box F1 57.00%</th>
    <th colspan="6" align="center">Fine-tuned YOLO26m · Box F1 79.00%</th>
    <th colspan="6" align="center">Ground-truth boxes (GT)</th>
  </tr>
  <tr>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left"><sub>CrossMOT&nbsp;[36]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>32.37</sub></td><td align="right"><sub>40.65</sub></td><td align="right"><sub>−4.94</sub></td><td align="right"><sub>143</sub></td><td align="right"><sub>12.44</sub></td><td align="right"><sub>23.52</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>64.74</sub></td><td align="right"><sub>75.69</sub></td><td align="right"><sub>54</sub></td><td align="right"><sub>130</sub></td><td align="right"><sub>30.41</sub></td><td align="right"><sub>41.69</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>33.45</sub></td><td align="right"><sub>43.40</sub></td><td align="right"><sub>30.03</sub></td><td align="right"><sub><ins>47</ins></sub></td><td align="right"><sub>25.15</sub></td><td align="right"><sub>42.09</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>54.16</sub></td><td align="right"><sub>55.04</sub></td><td align="right"><sub>47.56</sub></td><td align="right"><sub>157</sub></td><td align="right"><sub>51.08</sub></td><td align="right"><sub>51.71</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>15.24</sub></td><td align="right"><sub>16.34</sub></td><td align="right"><sub>8.90</sub></td><td align="right"><sub>54</sub></td><td align="right"><sub>0.10</sub></td><td align="right"><sub>11.17</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>59.08</sub></td><td align="right"><sub>62.96</sub></td><td align="right"><sub>60.83</sub></td><td align="right"><sub>187</sub></td><td align="right"><sub>0.05</sub></td><td align="right"><sub>16.30</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>21.34</sub></td><td align="right"><sub>24.72</sub></td><td align="right"><sub>12.73</sub></td><td align="right"><sub><strong>26</strong></sub></td><td align="right"><sub>0.13</sub></td><td align="right"><sub>17.35</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>63.42</sub></td><td align="right"><sub>72.79</sub></td><td align="right"><sub>67.07</sub></td><td align="right"><sub>224</sub></td><td align="right"><sub>2.84</sub></td><td align="right"><sub>19.90</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>32.79</sub></td><td align="right"><sub>43.98</sub></td><td align="right"><sub>27.11</sub></td><td align="right"><sub>103</sub></td><td align="right"><sub>19.76</sub></td><td align="right"><sub>42.16</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>94.51</sub></td><td align="right"><sub>94.11</sub></td><td align="right"><sub>97.36</sub></td><td align="right"><sub>115</sub></td><td align="right"><sub>91.60</sub></td><td align="right"><sub>91.64</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MV&#8209;GLMB&#8209;AB*</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>34.28</sub></td><td align="right"><sub>46.31</sub></td><td align="right"><sub><strong>35.81</strong></sub></td><td align="right"><sub>535</sub></td><td align="right"><sub>32.04</sub></td><td align="right"><sub>42.29</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>64.53</sub></td><td align="right"><sub>67.77</sub></td><td align="right"><sub>74.92</sub></td><td align="right"><sub>833</sub></td><td align="right"><sub>66.37</sub></td><td align="right"><sub>64.43</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>35.67</sub></td><td align="right"><sub>44.52</sub></td><td align="right"><sub>−4.75</sub></td><td align="right"><sub>459</sub></td><td align="right"><sub>45.92</sub></td><td align="right"><sub>44.28</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>95.48</sub></td><td align="right"><sub>94.39</sub></td><td align="right"><sub>98.25</sub></td><td align="right"><sub>89</sub></td><td align="right"><sub><ins>99.95</ins></sub></td><td align="right"><sub>94.35</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>38.893</sub></td><td align="right"><sub>45.740</sub></td><td align="right"><sub>13.312</sub></td><td align="right"><sub>281.667</sub></td><td align="right"><sub>30.627</sub></td><td align="right"><sub>41.427</sub></td>
    <td align="right"><sub><ins>42.54</ins></sub></td><td align="right"><sub><ins>57.46</ins></sub></td><td align="right"><sub>30.16</sub></td><td align="right"><sub>255</sub></td><td align="right"><sub><ins>46.74</ins></sub></td><td align="right"><sub><ins>57.89</ins></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>99.39</ins></sub></td><td align="right"><sub><ins>99.47</ins></sub></td><td align="right"><sub><ins>99.62</ins></sub></td><td align="right"><sub><ins>19</ins></sub></td><td align="right"><sub><strong>100</strong></sub></td><td align="right"><sub><ins>99.41</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub><ins>39.255</ins></sub></td><td align="right"><sub><ins>46.484</ins></sub></td><td align="right"><sub>13.641</sub></td><td align="right"><sub>262.333</sub></td><td align="right"><sub><strong>31.124</strong></sub></td><td align="right"><sub><ins>42.230</ins></sub></td>
    <td align="right"><sub><strong>42.69</strong></sub></td><td align="right"><sub><strong>57.87</strong></sub></td><td align="right"><sub><ins>30.20</ins></sub></td><td align="right"><sub>237</sub></td><td align="right"><sub><strong>47.14</strong></sub></td><td align="right"><sub><strong>58.59</strong></sub></td>
    <td align="right"><sub>47.12</sub></td><td align="right"><sub>53.28</sub></td><td align="right"><sub>43.97</sub></td><td align="right"><sub>824.67</sub></td><td align="right"><sub>57.98</sub></td><td align="right"><sub>50.80</sub></td>
    <td align="right"><sub><strong>99.48</strong></sub></td><td align="right"><sub><strong>99.56</strong></sub></td><td align="right"><sub><strong>99.71</strong></sub></td><td align="right"><sub><strong>15</strong></sub></td><td align="right"><sub><strong>100</strong></sub></td><td align="right"><sub><strong>99.51</strong></sub></td>
  </tr>
</tbody>
</table>

## MultiviewX

<table>
<thead>
  <tr>
    <th rowspan="2" align="left">Method</th>
    <th colspan="6" align="center">ChatGPT 6.3 · Box F1 22.66%</th>
    <th colspan="6" align="center">Pretrained YOLO11m · Box F1 66.88%</th>
    <th colspan="6" align="center">Fine-tuned YOLO26m · Box F1 88.80%</th>
    <th colspan="6" align="center">Ground-truth boxes (GT)</th>
  </tr>
  <tr>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left"><sub>CrossMOT&nbsp;[36]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>18.17</sub></td><td align="right"><sub>25.03</sub></td><td align="right"><sub>−1.58</sub></td><td align="right"><sub>847</sub></td><td align="right"><sub>4.12</sub></td><td align="right"><sub>12.79</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>31.69</sub></td><td align="right"><sub>40.37</sub></td><td align="right"><sub>31.81</sub></td><td align="right"><sub>1,362</sub></td><td align="right"><sub>12.37</sub></td><td align="right"><sub>21.77</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><strong>35.88</strong></sub></td><td align="right"><sub><strong>51.66</strong></sub></td><td align="right"><sub><strong>42.26</strong></sub></td><td align="right"><sub><ins>226</ins></sub></td><td align="right"><sub>38.03</sub></td><td align="right"><sub><strong>50.33</strong></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>77.32</sub></td><td align="right"><sub>79.25</sub></td><td align="right"><sub>79.96</sub></td><td align="right"><sub><ins>375</ins></sub></td><td align="right"><sub>80.60</sub></td><td align="right"><sub>79.16</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>11.52</sub></td><td align="right"><sub>14.45</sub></td><td align="right"><sub>6.32</sub></td><td align="right"><sub><strong>189</strong></sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>6.97</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>26.17</sub></td><td align="right"><sub>31.52</sub></td><td align="right"><sub>18.67</sub></td><td align="right"><sub>1,174</sub></td><td align="right"><sub>0.01</sub></td><td align="right"><sub>11.47</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>15.87</sub></td><td align="right"><sub>21.20</sub></td><td align="right"><sub>9.08</sub></td><td align="right"><sub>239</sub></td><td align="right"><sub>5.55</sub></td><td align="right"><sub>16.62</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>41.98</sub></td><td align="right"><sub>55.92</sub></td><td align="right"><sub>46.67</sub></td><td align="right"><sub>1,134</sub></td><td align="right"><sub>34.45</sub></td><td align="right"><sub>44.70</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>28.84</sub></td><td align="right"><sub>41.23</sub></td><td align="right"><sub>31.31</sub></td><td align="right"><sub>514</sub></td><td align="right"><sub>27.36</sub></td><td align="right"><sub>38.42</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>90.23</sub></td><td align="right"><sub>87.88</sub></td><td align="right"><sub><strong>98.33</strong></sub></td><td align="right"><sub><strong>164</strong></sub></td><td align="right"><sub>81.98</sub></td><td align="right"><sub>80.42</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MV&#8209;GLMB&#8209;AB*</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>30.86</sub></td><td align="right"><sub><ins>42.39</ins></sub></td><td align="right"><sub><ins>38.95</ins></sub></td><td align="right"><sub>2,005</sub></td><td align="right"><sub>34.58</sub></td><td align="right"><sub><ins>40.68</ins></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>63.87</sub></td><td align="right"><sub>65.32</sub></td><td align="right"><sub>73.36</sub></td><td align="right"><sub>2,228</sub></td><td align="right"><sub>67</sub></td><td align="right"><sub>64.26</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>12.57</sub></td><td align="right"><sub>4.44</sub></td><td align="right"><sub>−26.06</sub></td><td align="right"><sub>8,051</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>0.85</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>21.25</sub></td><td align="right"><sub>4.53</sub></td><td align="right"><sub>4.47</sub></td><td align="right"><sub>12,568</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>0.81</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>31.03</sub></td><td align="right"><sub>39.21</sub></td><td align="right"><sub>29.48</sub></td><td align="right"><sub>2,649</sub></td><td align="right"><sub><ins>45.80</ins></sub></td><td align="right"><sub>37.14</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>90.65</ins></sub></td><td align="right"><sub><ins>88.47</ins></sub></td><td align="right"><sub>94.98</sub></td><td align="right"><sub>660</sub></td><td align="right"><sub><strong>93.56</strong></sub></td><td align="right"><sub><ins>87.33</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>31.61</ins></sub></td><td align="right"><sub>40.42</sub></td><td align="right"><sub>30.11</sub></td><td align="right"><sub>2,569</sub></td><td align="right"><sub><strong>46</strong></sub></td><td align="right"><sub>38.54</sub></td>
    <td align="right"><sub>58.12</sub></td><td align="right"><sub>62.57</sub></td><td align="right"><sub>61.74</sub></td><td align="right"><sub>2283.67</sub></td><td align="right"><sub>70.76</sub></td><td align="right"><sub>61.65</sub></td>
    <td align="right"><sub><strong>91.47</strong></sub></td><td align="right"><sub><strong>89.58</strong></sub></td><td align="right"><sub><ins>95.33</ins></sub></td><td align="right"><sub>614</sub></td><td align="right"><sub><ins>93.43</ins></sub></td><td align="right"><sub><strong>88.46</strong></sub></td>
  </tr>
</tbody>
</table>

## MvMHAT

<table>
<thead>
  <tr>
    <th rowspan="2" align="left">Method</th>
    <th colspan="6" align="center">ChatGPT 6.3 · Box F1 48.62%</th>
    <th colspan="6" align="center">Pretrained YOLO11m · Box F1 82.41%</th>
    <th colspan="6" align="center">Fine-tuned YOLO26m · Box F1 91.78%</th>
    <th colspan="6" align="center">Ground-truth boxes (GT)</th>
  </tr>
  <tr>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left"><sub>CrossMOT&nbsp;[36]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>54.17</sub></td><td align="right"><sub>61.47</sub></td><td align="right"><sub>61.40</sub></td><td align="right"><sub>2,352</sub></td><td align="right"><sub><ins>69.12</ins></sub></td><td align="right"><sub>50.99</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>82.24</sub></td><td align="right"><sub>83.58</sub></td><td align="right"><sub>96.70</sub></td><td align="right"><sub>1,465</sub></td><td align="right"><sub>81.04</sub></td><td align="right"><sub>76.29</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><strong>64.24</strong></sub></td><td align="right"><sub><strong>76.56</strong></sub></td><td align="right"><sub><strong>73.82</strong></sub></td><td align="right"><sub>1,554</sub></td><td align="right"><sub><strong>72.24</strong></sub></td><td align="right"><sub><strong>67.75</strong></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>80.60</sub></td><td align="right"><sub>79.73</sub></td><td align="right"><sub>90.11</sub></td><td align="right"><sub>1,547</sub></td><td align="right"><sub>79.56</sub></td><td align="right"><sub>73.34</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>52.70</sub></td><td align="right"><sub>62.45</sub></td><td align="right"><sub>63.28</sub></td><td align="right"><sub><strong>950</strong></sub></td><td align="right"><sub>27.67</sub></td><td align="right"><sub>37.45</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>84.65</ins></sub></td><td align="right"><sub><ins>84.05</ins></sub></td><td align="right"><sub>98.79</sub></td><td align="right"><sub><strong>334</strong></sub></td><td align="right"><sub>34.76</sub></td><td align="right"><sub>50.65</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>54.91</ins></sub></td><td align="right"><sub><ins>67.18</ins></sub></td><td align="right"><sub>62.86</sub></td><td align="right"><sub><ins>1,212</ins></sub></td><td align="right"><sub>61.03</sub></td><td align="right"><sub><ins>58.45</ins></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>83.17</sub></td><td align="right"><sub><strong>84.91</strong></sub></td><td align="right"><sub>97.80</sub></td><td align="right"><sub>1,088</sub></td><td align="right"><sub>76.14</sub></td><td align="right"><sub>74.79</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>51.75</sub></td><td align="right"><sub>57.66</sub></td><td align="right"><sub>69.63</sub></td><td align="right"><sub>2,414</sub></td><td align="right"><sub>42.42</sub></td><td align="right"><sub>40.81</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>79.37</sub></td><td align="right"><sub>74.47</sub></td><td align="right"><sub>97.34</sub></td><td align="right"><sub>2,749</sub></td><td align="right"><sub>54.30</sub></td><td align="right"><sub>59.27</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MV&#8209;GLMB&#8209;AB*</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>42.19</sub></td><td align="right"><sub>50.67</sub></td><td align="right"><sub>53.42</sub></td><td align="right"><sub>9,880</sub></td><td align="right"><sub>54.24</sub></td><td align="right"><sub>42.26</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>56.86</sub></td><td align="right"><sub>57.52</sub></td><td align="right"><sub>68.93</sub></td><td align="right"><sub>11,437</sub></td><td align="right"><sub>66.64</sub></td><td align="right"><sub>51.36</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>36.29</sub></td><td align="right"><sub>33.90</sub></td><td align="right"><sub>41.32</sub></td><td align="right"><sub>40,401</sub></td><td align="right"><sub>42.40</sub></td><td align="right"><sub>20.48</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>54.01</sub></td><td align="right"><sub>44.41</sub></td><td align="right"><sub>73.36</sub></td><td align="right"><sub>48,384</sub></td><td align="right"><sub>52.17</sub></td><td align="right"><sub>28.41</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>53.83</sub></td><td align="right"><sub>59.50</sub></td><td align="right"><sub>71.58</sub></td><td align="right"><sub>2,456</sub></td><td align="right"><sub>67.82</sub></td><td align="right"><sub>51.10</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>83.78</sub></td><td align="right"><sub>78.80</sub></td><td align="right"><sub><ins>99.63</ins></sub></td><td align="right"><sub>671</sub></td><td align="right"><sub><ins>86.67</ins></sub></td><td align="right"><sub><ins>76.45</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>54.82</sub></td><td align="right"><sub>61.39</sub></td><td align="right"><sub><ins>71.61</ins></sub></td><td align="right"><sub>2,410</sub></td><td align="right"><sub>67.80</sub></td><td align="right"><sub>52.96</sub></td>
    <td align="right"><sub>59.09</sub></td><td align="right"><sub>62.24</sub></td><td align="right"><sub>82.76</sub></td><td align="right"><sub>2406.33</sub></td><td align="right"><sub>75.02</sub></td><td align="right"><sub>54.85</sub></td>
    <td align="right"><sub><strong>84.97</strong></sub></td><td align="right"><sub>80.37</sub></td><td align="right"><sub><strong>99.65</strong></sub></td><td align="right"><sub><ins>636</ins></sub></td><td align="right"><sub><strong>86.83</strong></sub></td><td align="right"><sub><strong>78.24</strong></sub></td>
  </tr>
</tbody>
</table>

## Notes

Bold and underlined scores mark the best and second-best methods for each metric within a dataset and input group. Higher is better for ↑ and lower is better for ↓. IDSW counts identity switches. GIDF1 denotes global IDF1.

All methods using pretrained YOLO11m share the same detections and original confidence scores. GT provides 2D boxes without identities or cross-view correspondences.

# Table III · 3D Tracking

## 3D-ZeF (05–08) [5]

<table>
<thead>
  <tr>
    <th rowspan="2" align="left">Method</th>
    <th colspan="8" align="center">SAM3<br><sub>Head F1 54.67% at 20 px</sub></th>
    <th colspan="8" align="center">BgDetector<br><sub>Offline detections in two views</sub></th>
    <th colspan="8" align="center">GT<br><sub>Anonymous head points and visible box sizes</sub></th>
  </tr>
  <tr>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>DetA↑</sub></th><th align="right"><sub>AssA↑</sub></th><th align="right"><sub>LocA↑</sub></th><th align="right"><sub>Frag↓</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>DetA↑</sub></th><th align="right"><sub>AssA↑</sub></th><th align="right"><sub>LocA↑</sub></th><th align="right"><sub>Frag↓</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>DetA↑</sub></th><th align="right"><sub>AssA↑</sub></th><th align="right"><sub>LocA↑</sub></th><th align="right"><sub>Frag↓</sub></th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left"><sub>3D&#8209;ZeF&nbsp;[5]&nbsp;(ZeF&#8209;E95)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><strong>28.87</strong></sub></td><td align="right"><sub><strong>37.44</strong></sub></td><td align="right"><sub>−1.5</sub></td><td align="right"><sub>30</sub></td><td align="right"><sub><ins>30.76</ins></sub></td><td align="right"><sub><strong>27.48</strong></sub></td><td align="right"><sub>70.04</sub></td><td align="right"><sub>375</sub></td>
    <td align="right"><sub><ins>71.35</ins></sub></td><td align="right"><sub><ins>79.46</ins></sub></td><td align="right"><sub><ins>78.67</ins></sub></td><td align="right"><sub>20</sub></td><td align="right"><sub><ins>78.97</ins></sub></td><td align="right"><sub><ins>65.49</ins></sub></td><td align="right"><sub>96.61</sub></td><td align="right"><sub>81</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>TrackFish3D&nbsp;[10]&nbsp;(public&nbsp;weights)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>11.23</sub></td><td align="right"><sub>9.20</sub></td><td align="right"><sub>−27.18</sub></td><td align="right"><sub>129</sub></td><td align="right"><sub>20.06</sub></td><td align="right"><sub>6.40</sub></td><td align="right"><sub>67.58</sub></td><td align="right"><sub>393</sub></td>
    <td align="right"><sub>38.75</sub></td><td align="right"><sub>39.84</sub></td><td align="right"><sub>55.73</sub></td><td align="right"><sub>131</sub></td><td align="right"><sub>59.77</sub></td><td align="right"><sub>25.58</sub></td><td align="right"><sub>98.56</sub></td><td align="right"><sub>163</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>OpenPTV&nbsp;[52]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>2.42</sub></td><td align="right"><sub>1.64</sub></td><td align="right"><sub>−1.29</sub></td><td align="right"><sub>564</sub></td><td align="right"><sub>14.69</sub></td><td align="right"><sub>0.46</sub></td><td align="right"><sub>70.08</sub></td><td align="right"><sub>433</sub></td>
    <td align="right"><sub>7.14</sub></td><td align="right"><sub>4.05</sub></td><td align="right"><sub>40.44</sub></td><td align="right"><sub>879</sub></td><td align="right"><sub>48.20</sub></td><td align="right"><sub>1.11</sub></td><td align="right"><sub><strong>99.93</strong></sub></td><td align="right"><sub>474</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Braid&nbsp;[53]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>3.14</sub></td><td align="right"><sub>3.79</sub></td><td align="right"><sub>−18.65</sub></td><td align="right"><sub><ins>5</ins></sub></td><td align="right"><sub>3.08</sub></td><td align="right"><sub>3.40</sub></td><td align="right"><sub>66.96</sub></td><td align="right"><sub><strong>26</strong></sub></td>
    <td align="right"><sub>6.88</sub></td><td align="right"><sub>10.06</sub></td><td align="right"><sub>−14.07</sub></td><td align="right"><sub>28</sub></td><td align="right"><sub>8.67</sub></td><td align="right"><sub>5.78</sub></td><td align="right"><sub>74.68</sub></td><td align="right"><sub><ins>37</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Flydra&nbsp;[54]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>2.97</sub></td><td align="right"><sub>3.33</sub></td><td align="right"><sub>−43.33</sub></td><td align="right"><sub><strong>4</strong></sub></td><td align="right"><sub>2.73</sub></td><td align="right"><sub>3.61</sub></td><td align="right"><sub>66.97</sub></td><td align="right"><sub><ins>27</ins></sub></td>
    <td align="right"><sub>4.88</sub></td><td align="right"><sub>8.06</sub></td><td align="right"><sub>−45.90</sub></td><td align="right"><sub><ins>6</ins></sub></td><td align="right"><sub>4.52</sub></td><td align="right"><sub>5.33</sub></td><td align="right"><sub>75.62</sub></td><td align="right"><sub><strong>20</strong></sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MyPTV&#8209;X<sup>*</sup></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>4.33</sub></td><td align="right"><sub>6.15</sub></td><td align="right"><sub><strong>2.94</strong></sub></td><td align="right"><sub>179</sub></td><td align="right"><sub>10.22</sub></td><td align="right"><sub>1.88</sub></td><td align="right"><sub><ins>72.99</ins></sub></td><td align="right"><sub>218</sub></td>
    <td align="right"><sub>37.05</sub></td><td align="right"><sub>28.92</sub></td><td align="right"><sub>76.59</sub></td><td align="right"><sub>167</sub></td><td align="right"><sub>77.73</sub></td><td align="right"><sub>17.84</sub></td><td align="right"><sub><ins>99.91</ins></sub></td><td align="right"><sub>160</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>RCDN&nbsp;(corrected)<sup>*</sup></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>24.16</ins></sub></td><td align="right"><sub>30.66</sub></td><td align="right"><sub>−14.62</sub></td><td align="right"><sub>102</sub></td><td align="right"><sub><strong>31.55</strong></sub></td><td align="right"><sub>19.56</sub></td><td align="right"><sub>69.59</sub></td><td align="right"><sub>758</sub></td>
    <td align="right"><sub>55.22</sub></td><td align="right"><sub>59.73</sub></td><td align="right"><sub>67.78</sub></td><td align="right"><sub>74</sub></td><td align="right"><sub>72.52</sub></td><td align="right"><sub>44.29</sub></td><td align="right"><sub>97.54</sub></td><td align="right"><sub>373</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>LabVisio&#8209;raw&nbsp;[55]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>5.32</sub></td><td align="right"><sub>6.19</sub></td><td align="right"><sub>−6.12</sub></td><td align="right"><sub>84</sub></td><td align="right"><sub>6.98</sub></td><td align="right"><sub>4.23</sub></td><td align="right"><sub>67.89</sub></td><td align="right"><sub>206</sub></td>
    <td align="right"><sub>25.31</sub></td><td align="right"><sub>30.94</sub></td><td align="right"><sub>32.77</sub></td><td align="right"><sub>121</sub></td><td align="right"><sub>34.44</sub></td><td align="right"><sub>20.35</sub></td><td align="right"><sub>97.23</sub></td><td align="right"><sub>197</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>23.74</sub></td><td align="right"><sub>35.17</sub></td><td align="right"><sub><ins>2.30</ins></sub></td><td align="right"><sub>60</sub></td><td align="right"><sub>28.27</sub></td><td align="right"><sub>20.37</sub></td><td align="right"><sub><strong>74.79</strong></sub></td><td align="right"><sub>439.67</sub></td>
    <td align="right"><sub><strong>86.68</strong></sub></td><td align="right"><sub><strong>94.15</strong></sub></td><td align="right"><sub><strong>88.85</strong></sub></td><td align="right"><sub><strong>0</strong></sub></td><td align="right"><sub><strong>86.43</strong></sub></td><td align="right"><sub><strong>86.92</strong></sub></td><td align="right"><sub>95.36</sub></td><td align="right"><sub>104</sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>23.86</sub></td><td align="right"><sub><ins>35.56</ins></sub></td><td align="right"><sub>2.27</sub></td><td align="right"><sub>59</sub></td><td align="right"><sub>28.31</sub></td><td align="right"><sub><ins>20.53</ins></sub></td><td align="right"><sub><strong>74.79</strong></sub></td><td align="right"><sub>442</sub></td>
    <td align="right"><sub><strong>86.68</strong></sub></td><td align="right"><sub><strong>94.15</strong></sub></td><td align="right"><sub><strong>88.85</strong></sub></td><td align="right"><sub><strong>0</strong></sub></td><td align="right"><sub><strong>86.43</strong></sub></td><td align="right"><sub><strong>86.92</strong></sub></td><td align="right"><sub>95.36</sub></td><td align="right"><sub>104</sub></td>
  </tr>
</tbody>
</table>

# Table IV · Multi-View Multi-Object Tracking Performance on GMVMOT

<table>
<thead>
  <tr>
    <th rowspan="2" align="left">Method</th>
    <th colspan="6" align="center">Anonymous ground-truth boxes (GT)</th>
    <th colspan="6" align="center">Shared detections (DET)</th>
  </tr>
  <tr>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
  </tr>
</thead>
<tbody>
  <tr><th colspan="13" align="left">(a) 2D tracking methods</th></tr>
  <tr>
    <td align="left"><sub>CrossMOT&nbsp;[36]</sub></td>
    <td align="right"><sub>73.90</sub></td><td align="right"><sub>80.34</sub></td><td align="right"><sub>90.69</sub></td><td align="right"><sub>345,913</sub></td><td align="right"><sub>0.195</sub></td><td align="right"><sub>20.02</sub></td>
    <td align="right"><sub>62.23</sub></td><td align="right"><sub>69.40</sub></td><td align="right"><sub>79.02</sub></td><td align="right"><sub>523,091</sub></td><td align="right"><sub>0.135</sub></td><td align="right"><sub>17.39</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>85.80</sub></td><td align="right"><sub>82.19</sub></td><td align="right"><sub>96.55</sub></td><td align="right"><sub>660,329</sub></td><td align="right"><sub>67.75</sub></td><td align="right"><sub>62.22</sub></td>
    <td align="right"><sub>69.00</sub></td><td align="right"><sub>69.77</sub></td><td align="right"><sub>83.56</sub></td><td align="right"><sub>1,029,575</sub></td><td align="right"><sub>57.31</sub></td><td align="right"><sub>48.69</sub></td>
  </tr>
  <tr><th colspan="13" align="left">(b) 3D tracking methods</th></tr>
  <tr>
    <td align="left"><sub>3D&#8209;ZeF&nbsp;[5]&nbsp;(ZeF&#8209;E95)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>TrackFish3D&nbsp;[10]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>OpenPTV&nbsp;[52]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Braid&nbsp;[53]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Flydra&nbsp;[54]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>LabVisio&#8209;raw&nbsp;[55]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>90.73</sub></td><td align="right"><sub>91.14</sub></td><td align="right"><sub>93.21</sub></td><td align="right"><sub>169,306</sub></td><td align="right"><sub>96.39</sub></td><td align="right"><sub>90.33</sub></td>
    <td align="right"><sub>76.11</sub></td><td align="right"><sub>83.58</sub></td><td align="right"><sub>81.10</sub></td><td align="right"><sub>415,958</sub></td><td align="right"><sub>86.58</sub></td><td align="right"><sub>79.22</sub></td>
  </tr>
</tbody>
</table>
