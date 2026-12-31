# Table II · Multi-View 2D Tracking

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
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left">CrossMOT&nbsp;[36]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">32.37</td><td align="right">40.65</td><td align="right">−4.94</td><td align="right">143</td><td align="right">12.44</td><td align="right">23.52</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">64.74</td><td align="right">75.69</td><td align="right">54</td><td align="right">130</td><td align="right">30.41</td><td align="right">41.69</td>
  </tr>
  <tr>
    <td align="left">GMT&nbsp;[14]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">33.45</td><td align="right">43.40</td><td align="right">30.03</td><td align="right"><ins>47</ins></td><td align="right">25.15</td><td align="right">42.09</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">54.16</td><td align="right">55.04</td><td align="right">47.56</td><td align="right">157</td><td align="right">51.08</td><td align="right">51.71</td>
  </tr>
  <tr>
    <td align="left">MvMHAT&nbsp;[4]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">15.24</td><td align="right">16.34</td><td align="right">8.90</td><td align="right">54</td><td align="right">0.10</td><td align="right">11.17</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">59.08</td><td align="right">62.96</td><td align="right">60.83</td><td align="right">187</td><td align="right">0.05</td><td align="right">16.30</td>
  </tr>
  <tr>
    <td align="left">MvMHAT++&nbsp;[13]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">21.34</td><td align="right">24.72</td><td align="right">12.73</td><td align="right"><strong>26</strong></td><td align="right">0.13</td><td align="right">17.35</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">63.42</td><td align="right">72.79</td><td align="right">67.07</td><td align="right">224</td><td align="right">2.84</td><td align="right">19.90</td>
  </tr>
  <tr>
    <td align="left">UMPN&nbsp;[15]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">32.79</td><td align="right">43.98</td><td align="right">27.11</td><td align="right">103</td><td align="right">19.76</td><td align="right">42.16</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">94.51</td><td align="right">94.11</td><td align="right">97.36</td><td align="right">115</td><td align="right">91.60</td><td align="right">91.64</td>
  </tr>
  <tr>
    <td align="left">MV&#8209;GLMB&#8209;AB*</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">34.28</td><td align="right">46.31</td><td align="right"><strong>35.81</strong></td><td align="right">535</td><td align="right">32.04</td><td align="right">42.29</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">64.53</td><td align="right">67.77</td><td align="right">74.92</td><td align="right">833</td><td align="right">66.37</td><td align="right">64.43</td>
  </tr>
  <tr>
    <td align="left">ReST&nbsp;[7]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">35.67</td><td align="right">44.52</td><td align="right">−4.75</td><td align="right">459</td><td align="right">45.92</td><td align="right">44.28</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">95.48</td><td align="right">94.39</td><td align="right">98.25</td><td align="right">89</td><td align="right"><ins>99.95</ins></td><td align="right">94.35</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>42.54</ins></td><td align="right"><ins>57.46</ins></td><td align="right">30.16</td><td align="right">255</td><td align="right"><ins>46.74</ins></td><td align="right"><ins>57.89</ins></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>99.39</ins></td><td align="right"><ins>99.47</ins></td><td align="right"><ins>99.62</ins></td><td align="right"><ins>19</ins></td><td align="right"><strong>100</strong></td><td align="right"><ins>99.41</ins></td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><strong>42.69</strong></td><td align="right"><strong>57.87</strong></td><td align="right"><ins>30.20</ins></td><td align="right">237</td><td align="right"><strong>47.14</strong></td><td align="right"><strong>58.59</strong></td>
    <td align="right">47.12</td><td align="right">53.28</td><td align="right">43.97</td><td align="right">824.67</td><td align="right">57.98</td><td align="right">50.80</td>
    <td align="right"><strong>99.48</strong></td><td align="right"><strong>99.56</strong></td><td align="right"><strong>99.71</strong></td><td align="right"><strong>15</strong></td><td align="right"><strong>100</strong></td><td align="right"><strong>99.51</strong></td>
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
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left">CrossMOT&nbsp;[36]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">18.17</td><td align="right">25.03</td><td align="right">−1.58</td><td align="right">847</td><td align="right">4.12</td><td align="right">12.79</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">31.69</td><td align="right">40.37</td><td align="right">31.81</td><td align="right">1,362</td><td align="right">12.37</td><td align="right">21.77</td>
  </tr>
  <tr>
    <td align="left">GMT&nbsp;[14]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><strong>35.88</strong></td><td align="right"><strong>51.66</strong></td><td align="right"><strong>42.26</strong></td><td align="right"><ins>226</ins></td><td align="right">38.03</td><td align="right"><strong>50.33</strong></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">77.32</td><td align="right">79.25</td><td align="right">79.96</td><td align="right"><ins>375</ins></td><td align="right">80.60</td><td align="right">79.16</td>
  </tr>
  <tr>
    <td align="left">MvMHAT&nbsp;[4]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">11.52</td><td align="right">14.45</td><td align="right">6.32</td><td align="right"><strong>189</strong></td><td align="right">0</td><td align="right">6.97</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">26.17</td><td align="right">31.52</td><td align="right">18.67</td><td align="right">1,174</td><td align="right">0.01</td><td align="right">11.47</td>
  </tr>
  <tr>
    <td align="left">MvMHAT++&nbsp;[13]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">15.87</td><td align="right">21.20</td><td align="right">9.08</td><td align="right">239</td><td align="right">5.55</td><td align="right">16.62</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">41.98</td><td align="right">55.92</td><td align="right">46.67</td><td align="right">1,134</td><td align="right">34.45</td><td align="right">44.70</td>
  </tr>
  <tr>
    <td align="left">UMPN&nbsp;[15]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">28.84</td><td align="right">41.23</td><td align="right">31.31</td><td align="right">514</td><td align="right">27.36</td><td align="right">38.42</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">90.23</td><td align="right">87.88</td><td align="right"><strong>98.33</strong></td><td align="right"><strong>164</strong></td><td align="right">81.98</td><td align="right">80.42</td>
  </tr>
  <tr>
    <td align="left">MV&#8209;GLMB&#8209;AB*</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">30.86</td><td align="right"><ins>42.39</ins></td><td align="right"><ins>38.95</ins></td><td align="right">2,005</td><td align="right">34.58</td><td align="right"><ins>40.68</ins></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">63.87</td><td align="right">65.32</td><td align="right">73.36</td><td align="right">2,228</td><td align="right">67</td><td align="right">64.26</td>
  </tr>
  <tr>
    <td align="left">ReST&nbsp;[7]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">12.57</td><td align="right">4.44</td><td align="right">−26.06</td><td align="right">8,051</td><td align="right">0</td><td align="right">0.85</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">21.25</td><td align="right">4.53</td><td align="right">4.47</td><td align="right">12,568</td><td align="right">0</td><td align="right">0.81</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">31.03</td><td align="right">39.21</td><td align="right">29.48</td><td align="right">2,649</td><td align="right"><ins>45.80</ins></td><td align="right">37.14</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>90.65</ins></td><td align="right"><ins>88.47</ins></td><td align="right">94.98</td><td align="right">660</td><td align="right"><strong>93.56</strong></td><td align="right"><ins>87.33</ins></td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>31.61</ins></td><td align="right">40.42</td><td align="right">30.11</td><td align="right">2,569</td><td align="right"><strong>46</strong></td><td align="right">38.54</td>
    <td align="right">58.12</td><td align="right">62.57</td><td align="right">61.74</td><td align="right">2283.67</td><td align="right">70.76</td><td align="right">61.65</td>
    <td align="right"><strong>91.47</strong></td><td align="right"><strong>89.58</strong></td><td align="right"><ins>95.33</ins></td><td align="right">614</td><td align="right"><ins>93.43</ins></td><td align="right"><strong>88.46</strong></td>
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
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left">CrossMOT&nbsp;[36]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">54.17</td><td align="right">61.47</td><td align="right">61.40</td><td align="right">2,352</td><td align="right"><ins>69.12</ins></td><td align="right">50.99</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">82.24</td><td align="right">83.58</td><td align="right">96.70</td><td align="right">1,465</td><td align="right">81.04</td><td align="right">76.29</td>
  </tr>
  <tr>
    <td align="left">GMT&nbsp;[14]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><strong>64.24</strong></td><td align="right"><strong>76.56</strong></td><td align="right"><strong>73.82</strong></td><td align="right">1,554</td><td align="right"><strong>72.24</strong></td><td align="right"><strong>67.75</strong></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">80.60</td><td align="right">79.73</td><td align="right">90.11</td><td align="right">1,547</td><td align="right">79.56</td><td align="right">73.34</td>
  </tr>
  <tr>
    <td align="left">MvMHAT&nbsp;[4]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">52.70</td><td align="right">62.45</td><td align="right">63.28</td><td align="right"><strong>950</strong></td><td align="right">27.67</td><td align="right">37.45</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>84.65</ins></td><td align="right"><ins>84.05</ins></td><td align="right">98.79</td><td align="right"><strong>334</strong></td><td align="right">34.76</td><td align="right">50.65</td>
  </tr>
  <tr>
    <td align="left">MvMHAT++&nbsp;[13]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>54.91</ins></td><td align="right"><ins>67.18</ins></td><td align="right">62.86</td><td align="right"><ins>1,212</ins></td><td align="right">61.03</td><td align="right"><ins>58.45</ins></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">83.17</td><td align="right"><strong>84.91</strong></td><td align="right">97.80</td><td align="right">1,088</td><td align="right">76.14</td><td align="right">74.79</td>
  </tr>
  <tr>
    <td align="left">UMPN&nbsp;[15]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">51.75</td><td align="right">57.66</td><td align="right">69.63</td><td align="right">2,414</td><td align="right">42.42</td><td align="right">40.81</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">79.37</td><td align="right">74.47</td><td align="right">97.34</td><td align="right">2,749</td><td align="right">54.30</td><td align="right">59.27</td>
  </tr>
  <tr>
    <td align="left">MV&#8209;GLMB&#8209;AB*</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">42.19</td><td align="right">50.67</td><td align="right">53.42</td><td align="right">9,880</td><td align="right">54.24</td><td align="right">42.26</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">56.86</td><td align="right">57.52</td><td align="right">68.93</td><td align="right">11,437</td><td align="right">66.64</td><td align="right">51.36</td>
  </tr>
  <tr>
    <td align="left">ReST&nbsp;[7]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">36.29</td><td align="right">33.90</td><td align="right">41.32</td><td align="right">40,401</td><td align="right">42.40</td><td align="right">20.48</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">54.01</td><td align="right">44.41</td><td align="right">73.36</td><td align="right">48,384</td><td align="right">52.17</td><td align="right">28.41</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">53.83</td><td align="right">59.50</td><td align="right">71.58</td><td align="right">2,456</td><td align="right">67.82</td><td align="right">51.10</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">83.78</td><td align="right">78.80</td><td align="right"><ins>99.63</ins></td><td align="right">671</td><td align="right"><ins>86.67</ins></td><td align="right"><ins>76.45</ins></td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">54.82</td><td align="right">61.39</td><td align="right"><ins>71.61</ins></td><td align="right">2,410</td><td align="right">67.80</td><td align="right">52.96</td>
    <td align="right">59.09</td><td align="right">62.24</td><td align="right">82.76</td><td align="right">2406.33</td><td align="right">75.02</td><td align="right">54.85</td>
    <td align="right"><strong>84.97</strong></td><td align="right">80.37</td><td align="right"><strong>99.65</strong></td><td align="right"><ins>636</ins></td><td align="right"><strong>86.83</strong></td><td align="right"><strong>78.24</strong></td>
  </tr>
</tbody>
</table>

## Notes

Bold and underlined scores mark the best and second-best methods for each metric within a dataset and input group. Higher is better for ↑ and lower is better for ↓. IDSW counts identity switches. GIDF1 denotes global IDF1.

All methods using pretrained YOLO11m share the same detections and original confidence scores. GT provides 2D boxes without identities or cross-view correspondences.

For Ours (full model) with fine-tuned YOLO26m, the scores are means over seeds 42, 43 and 44. IDSW is averaged before rounding.

Dataset references follow the manuscript. WILDTRACK [6], MultiviewX [16], MvMHAT [4]. The asterisk marks MV-GLMB-AB as adapted to the evaluation protocol.
