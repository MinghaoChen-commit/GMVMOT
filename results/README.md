# Table II · Multi-View 2D Tracking

Detectors appear in order of increasing mean F1 across the three datasets. Each header reports box F1 at IoU ≥ 0.50 for that dataset. GT is the reference input. A dash (—) marks an unreported result. A dagger (—†) means the tracker ran but returned no valid tracks. Neither entry is ranked. Numeric zeros are included in the rankings.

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
    <td align="right">36.10</td><td align="right">44.54</td><td align="right">10.18</td><td align="right">97</td><td align="right">13.67</td><td align="right">26.37</td>
    <td align="right">32.37</td><td align="right">40.65</td><td align="right">−4.94</td><td align="right">143</td><td align="right">12.44</td><td align="right">23.52</td>
    <td align="right">44.19</td><td align="right"><strong>55.24</strong></td><td align="right">37.99</td><td align="right">270</td><td align="right">14.24</td><td align="right">28.90</td>
    <td align="right">64.74</td><td align="right">75.69</td><td align="right">54</td><td align="right">130</td><td align="right">30.41</td><td align="right">41.69</td>
  </tr>
  <tr>
    <td align="left">GMT&nbsp;[14]</td>
    <td align="right">31.48</td><td align="right">34.85</td><td align="right"><ins>23.04</ins></td><td align="right"><strong>25</strong></td><td align="right">17.95</td><td align="right">30.84</td>
    <td align="right">33.45</td><td align="right">43.40</td><td align="right">30.03</td><td align="right"><ins>47</ins></td><td align="right">25.15</td><td align="right">42.09</td>
    <td align="right">42.73</td><td align="right">52.23</td><td align="right">41.02</td><td align="right">82</td><td align="right">37.99</td><td align="right"><ins>50.59</ins></td>
    <td align="right">54.16</td><td align="right">55.04</td><td align="right">47.56</td><td align="right">157</td><td align="right">51.08</td><td align="right">51.71</td>
  </tr>
  <tr>
    <td align="left">MvMHAT&nbsp;[4]</td>
    <td align="right">34.87</td><td align="right">41.93</td><td align="right">12.70</td><td align="right"><ins>89</ins></td><td align="right">0</td><td align="right">15.12</td>
    <td align="right">15.24</td><td align="right">16.34</td><td align="right">8.90</td><td align="right">54</td><td align="right">0.10</td><td align="right">11.17</td>
    <td align="right">16.86</td><td align="right">15.18</td><td align="right">10.59</td><td align="right"><ins>54</ins></td><td align="right">0.07</td><td align="right">9.71</td>
    <td align="right">59.08</td><td align="right">62.96</td><td align="right">60.83</td><td align="right">187</td><td align="right">0.05</td><td align="right">16.30</td>
  </tr>
  <tr>
    <td align="left">MvMHAT++&nbsp;[13]</td>
    <td align="right">36.49</td><td align="right">44.76</td><td align="right">10.67</td><td align="right">115</td><td align="right">0</td><td align="right">15.83</td>
    <td align="right">21.34</td><td align="right">24.72</td><td align="right">12.73</td><td align="right"><strong>26</strong></td><td align="right">0.13</td><td align="right">17.35</td>
    <td align="right">24.86</td><td align="right">24.59</td><td align="right">15.01</td><td align="right"><strong>37</strong></td><td align="right">0</td><td align="right">15.32</td>
    <td align="right">63.42</td><td align="right">72.79</td><td align="right">67.07</td><td align="right">224</td><td align="right">2.84</td><td align="right">19.90</td>
  </tr>
  <tr>
    <td align="left">UMPN&nbsp;[15]</td>
    <td align="right"><strong>41.53</strong></td><td align="right"><strong>51.38</strong></td><td align="right">17.78</td><td align="right">112</td><td align="right">27.23</td><td align="right"><strong>44.60</strong></td>
    <td align="right">32.79</td><td align="right">43.98</td><td align="right">27.11</td><td align="right">103</td><td align="right">19.76</td><td align="right">42.16</td>
    <td align="right">38.79</td><td align="right">47.68</td><td align="right">36.43</td><td align="right">127</td><td align="right">26.18</td><td align="right">46.17</td>
    <td align="right">94.51</td><td align="right">94.11</td><td align="right">97.36</td><td align="right">115</td><td align="right">91.60</td><td align="right">91.64</td>
  </tr>
  <tr>
    <td align="left">MV&#8209;GLMB&#8209;AB*</td>
    <td align="right">33.82</td><td align="right">43.16</td><td align="right"><strong>26.86</strong></td><td align="right">406</td><td align="right">24.36</td><td align="right">40.39</td>
    <td align="right">34.28</td><td align="right">46.31</td><td align="right"><strong>35.81</strong></td><td align="right">535</td><td align="right">32.04</td><td align="right">42.29</td>
    <td align="right">38.98</td><td align="right">48.41</td><td align="right">38.74</td><td align="right">1,082</td><td align="right">37.50</td><td align="right">45.54</td>
    <td align="right">64.53</td><td align="right">67.77</td><td align="right">74.92</td><td align="right">833</td><td align="right">66.37</td><td align="right">64.43</td>
  </tr>
  <tr>
    <td align="left">ReST&nbsp;[7]</td>
    <td align="right">37.22</td><td align="right">43.01</td><td align="right">11.95</td><td align="right">334</td><td align="right"><ins>30.79</ins></td><td align="right">38.74</td>
    <td align="right">35.67</td><td align="right">44.52</td><td align="right">−4.75</td><td align="right">459</td><td align="right">45.92</td><td align="right">44.28</td>
    <td align="right">19.81</td><td align="right">15.01</td><td align="right">−12.54</td><td align="right">3,399</td><td align="right">51.58</td><td align="right">13.24</td>
    <td align="right">95.48</td><td align="right">94.39</td><td align="right">98.25</td><td align="right">89</td><td align="right"><ins>99.95</ins></td><td align="right">94.35</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right">38.893</td><td align="right">45.740</td><td align="right">13.312</td><td align="right">281.667</td><td align="right">30.627</td><td align="right">41.427</td>
    <td align="right"><ins>42.54</ins></td><td align="right"><ins>57.46</ins></td><td align="right">30.16</td><td align="right">255</td><td align="right"><ins>46.74</ins></td><td align="right"><ins>57.89</ins></td>
    <td align="right"><ins>46.52</ins></td><td align="right">51.74</td><td align="right"><ins>41.95</ins></td><td align="right">863</td><td align="right"><ins>56.17</ins></td><td align="right">49.97</td>
    <td align="right"><ins>99.39</ins></td><td align="right"><ins>99.47</ins></td><td align="right"><ins>99.62</ins></td><td align="right"><ins>19</ins></td><td align="right"><strong>100</strong></td><td align="right"><ins>99.41</ins></td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right"><ins>39.255</ins></td><td align="right"><ins>46.484</ins></td><td align="right">13.641</td><td align="right">262.333</td><td align="right"><strong>31.124</strong></td><td align="right"><ins>42.230</ins></td>
    <td align="right"><strong>42.69</strong></td><td align="right"><strong>57.87</strong></td><td align="right"><ins>30.20</ins></td><td align="right">237</td><td align="right"><strong>47.14</strong></td><td align="right"><strong>58.59</strong></td>
    <td align="right"><strong>47.12</strong></td><td align="right"><ins>53.28</ins></td><td align="right"><strong>43.97</strong></td><td align="right">824.67</td><td align="right"><strong>57.98</strong></td><td align="right"><strong>50.80</strong></td>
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
    <td align="right">6.60</td><td align="right">5.60</td><td align="right">−39.34</td><td align="right">691</td><td align="right">0</td><td align="right">2.87</td>
    <td align="right">18.17</td><td align="right">25.03</td><td align="right">−1.58</td><td align="right">847</td><td align="right">4.12</td><td align="right">12.79</td>
    <td align="right">27.18</td><td align="right">35.46</td><td align="right">22.99</td><td align="right">1,245</td><td align="right">12.38</td><td align="right">20.72</td>
    <td align="right">31.69</td><td align="right">40.37</td><td align="right">31.81</td><td align="right">1,362</td><td align="right">12.37</td><td align="right">21.77</td>
  </tr>
  <tr>
    <td align="left">GMT&nbsp;[14]</td>
    <td align="right">—†</td><td align="right">—†</td><td align="right">—†</td><td align="right">—†</td><td align="right">—†</td><td align="right">—†</td>
    <td align="right"><strong>35.88</strong></td><td align="right"><strong>51.66</strong></td><td align="right"><strong>42.26</strong></td><td align="right"><ins>226</ins></td><td align="right">38.03</td><td align="right"><strong>50.33</strong></td>
    <td align="right"><strong>65.37</strong></td><td align="right"><strong>75.95</strong></td><td align="right"><strong>72.23</strong></td><td align="right"><strong>291</strong></td><td align="right"><strong>71.76</strong></td><td align="right"><strong>75.90</strong></td>
    <td align="right">77.32</td><td align="right">79.25</td><td align="right">79.96</td><td align="right"><ins>375</ins></td><td align="right">80.60</td><td align="right">79.16</td>
  </tr>
  <tr>
    <td align="left">MvMHAT&nbsp;[4]</td>
    <td align="right">6.36</td><td align="right">6.41</td><td align="right"><ins>−16.11</ins></td><td align="right"><strong>323</strong></td><td align="right">0</td><td align="right">2.97</td>
    <td align="right">11.52</td><td align="right">14.45</td><td align="right">6.32</td><td align="right"><strong>189</strong></td><td align="right">0</td><td align="right">6.97</td>
    <td align="right">19.34</td><td align="right">25.04</td><td align="right">13.77</td><td align="right"><ins>675</ins></td><td align="right">0.03</td><td align="right">9.68</td>
    <td align="right">26.17</td><td align="right">31.52</td><td align="right">18.67</td><td align="right">1,174</td><td align="right">0.01</td><td align="right">11.47</td>
  </tr>
  <tr>
    <td align="left">MvMHAT++&nbsp;[13]</td>
    <td align="right">8.01</td><td align="right">7.67</td><td align="right">−29.20</td><td align="right"><ins>513</ins></td><td align="right">0.17</td><td align="right">3.97</td>
    <td align="right">15.87</td><td align="right">21.20</td><td align="right">9.08</td><td align="right">239</td><td align="right">5.55</td><td align="right">16.62</td>
    <td align="right">32.37</td><td align="right">45.55</td><td align="right">32.14</td><td align="right">802</td><td align="right">25.54</td><td align="right">38.25</td>
    <td align="right">41.98</td><td align="right">55.92</td><td align="right">46.67</td><td align="right">1,134</td><td align="right">34.45</td><td align="right">44.70</td>
  </tr>
  <tr>
    <td align="left">UMPN&nbsp;[15]</td>
    <td align="right">8.82</td><td align="right"><strong>9.37</strong></td><td align="right">−24.09</td><td align="right">843</td><td align="right"><ins>0.92</ins></td><td align="right"><strong>5.28</strong></td>
    <td align="right">28.84</td><td align="right">41.23</td><td align="right">31.31</td><td align="right">514</td><td align="right">27.36</td><td align="right">38.42</td>
    <td align="right">52.48</td><td align="right">59.18</td><td align="right"><ins>62.68</ins></td><td align="right">923</td><td align="right">54.34</td><td align="right">56.78</td>
    <td align="right">90.23</td><td align="right">87.88</td><td align="right"><strong>98.33</strong></td><td align="right"><strong>164</strong></td><td align="right">81.98</td><td align="right">80.42</td>
  </tr>
  <tr>
    <td align="left">MV&#8209;GLMB&#8209;AB*</td>
    <td align="right">7.59</td><td align="right">7.09</td><td align="right"><strong>−14.44</strong></td><td align="right">615</td><td align="right"><strong>1.51</strong></td><td align="right"><ins>4.90</ins></td>
    <td align="right">30.86</td><td align="right"><ins>42.39</ins></td><td align="right"><ins>38.95</ins></td><td align="right">2,005</td><td align="right">34.58</td><td align="right"><ins>40.68</ins></td>
    <td align="right">48.37</td><td align="right">54.05</td><td align="right">58.16</td><td align="right">2,405</td><td align="right">52.56</td><td align="right">52.63</td>
    <td align="right">63.87</td><td align="right">65.32</td><td align="right">73.36</td><td align="right">2,228</td><td align="right">67</td><td align="right">64.26</td>
  </tr>
  <tr>
    <td align="left">ReST&nbsp;[7]</td>
    <td align="right">7.07</td><td align="right">3.83</td><td align="right">−41.78</td><td align="right">2,030</td><td align="right">0</td><td align="right">0.92</td>
    <td align="right">12.57</td><td align="right">4.44</td><td align="right">−26.06</td><td align="right">8,051</td><td align="right">0</td><td align="right">0.85</td>
    <td align="right">17.74</td><td align="right">4.60</td><td align="right">−3.78</td><td align="right">10,785</td><td align="right">0</td><td align="right">0.84</td>
    <td align="right">21.25</td><td align="right">4.53</td><td align="right">4.47</td><td align="right">12,568</td><td align="right">0</td><td align="right">0.81</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right"><ins>9.13</ins></td><td align="right">8.17</td><td align="right">−37.24</td><td align="right">1,428</td><td align="right">0.32</td><td align="right">3.62</td>
    <td align="right">31.03</td><td align="right">39.21</td><td align="right">29.48</td><td align="right">2,649</td><td align="right"><ins>45.80</ins></td><td align="right">37.14</td>
    <td align="right">54.25</td><td align="right">57.11</td><td align="right">58.06</td><td align="right">2,766</td><td align="right">70.63</td><td align="right">56.05</td>
    <td align="right"><ins>90.65</ins></td><td align="right"><ins>88.47</ins></td><td align="right">94.98</td><td align="right">660</td><td align="right"><strong>93.56</strong></td><td align="right"><ins>87.33</ins></td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right"><strong>9.16</strong></td><td align="right"><ins>8.27</ins></td><td align="right">−37.38</td><td align="right">1,445</td><td align="right">0.48</td><td align="right">3.80</td>
    <td align="right"><ins>31.61</ins></td><td align="right">40.42</td><td align="right">30.11</td><td align="right">2,569</td><td align="right"><strong>46</strong></td><td align="right">38.54</td>
    <td align="right"><ins>58.12</ins></td><td align="right"><ins>62.57</ins></td><td align="right">61.74</td><td align="right">2283.67</td><td align="right"><ins>70.76</ins></td><td align="right"><ins>61.65</ins></td>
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
    <td align="right">30.01</td><td align="right">35.62</td><td align="right">−9.20</td><td align="right">2,299</td><td align="right">15.41</td><td align="right"><ins>27.01</ins></td>
    <td align="right">54.17</td><td align="right">61.47</td><td align="right">61.40</td><td align="right">2,352</td><td align="right"><ins>69.12</ins></td><td align="right">50.99</td>
    <td align="right">63.32</td><td align="right">71.35</td><td align="right">80.67</td><td align="right">2,334</td><td align="right">74.44</td><td align="right">61.11</td>
    <td align="right">82.24</td><td align="right">83.58</td><td align="right">96.70</td><td align="right">1,465</td><td align="right">81.04</td><td align="right">76.29</td>
  </tr>
  <tr>
    <td align="left">GMT&nbsp;[14]</td>
    <td align="right">21.83</td><td align="right">30.95</td><td align="right"><strong>26.93</strong></td><td align="right"><strong>1,318</strong></td><td align="right">17.29</td><td align="right">25.87</td>
    <td align="right"><strong>64.24</strong></td><td align="right"><strong>76.56</strong></td><td align="right"><strong>73.82</strong></td><td align="right">1,554</td><td align="right"><strong>72.24</strong></td><td align="right"><strong>67.75</strong></td>
    <td align="right"><strong>70.01</strong></td><td align="right"><strong>79.70</strong></td><td align="right">82.19</td><td align="right">1,884</td><td align="right"><strong>76.75</strong></td><td align="right"><strong>72.65</strong></td>
    <td align="right">80.60</td><td align="right">79.73</td><td align="right">90.11</td><td align="right">1,547</td><td align="right">79.56</td><td align="right">73.34</td>
  </tr>
  <tr>
    <td align="left">MvMHAT&nbsp;[4]</td>
    <td align="right"><strong>32.41</strong></td><td align="right"><strong>38.51</strong></td><td align="right">−7.98</td><td align="right"><ins>1,570</ins></td><td align="right">5.55</td><td align="right">21.44</td>
    <td align="right">52.70</td><td align="right">62.45</td><td align="right">63.28</td><td align="right"><strong>950</strong></td><td align="right">27.67</td><td align="right">37.45</td>
    <td align="right">60.24</td><td align="right">68.06</td><td align="right">73.14</td><td align="right"><strong>870</strong></td><td align="right">26.29</td><td align="right">40.77</td>
    <td align="right"><ins>84.65</ins></td><td align="right"><ins>84.05</ins></td><td align="right">98.79</td><td align="right"><strong>334</strong></td><td align="right">34.76</td><td align="right">50.65</td>
  </tr>
  <tr>
    <td align="left">MvMHAT++&nbsp;[13]</td>
    <td align="right"><ins>30.12</ins></td><td align="right"><ins>36.16</ins></td><td align="right">−9.02</td><td align="right">2,279</td><td align="right">19.93</td><td align="right"><strong>29.10</strong></td>
    <td align="right"><ins>54.91</ins></td><td align="right"><ins>67.18</ins></td><td align="right">62.86</td><td align="right"><ins>1,212</ins></td><td align="right">61.03</td><td align="right"><ins>58.45</ins></td>
    <td align="right"><ins>63.47</ins></td><td align="right"><ins>73.98</ins></td><td align="right">73.08</td><td align="right"><ins>1,041</ins></td><td align="right">60.44</td><td align="right"><ins>61.59</ins></td>
    <td align="right">83.17</td><td align="right"><strong>84.91</strong></td><td align="right">97.80</td><td align="right">1,088</td><td align="right">76.14</td><td align="right">74.79</td>
  </tr>
  <tr>
    <td align="left">UMPN&nbsp;[15]</td>
    <td align="right">29.21</td><td align="right">32.64</td><td align="right">−8.73</td><td align="right">3,008</td><td align="right">11.24</td><td align="right">22.71</td>
    <td align="right">51.75</td><td align="right">57.66</td><td align="right">69.63</td><td align="right">2,414</td><td align="right">42.42</td><td align="right">40.81</td>
    <td align="right">54.28</td><td align="right">57.53</td><td align="right">77.39</td><td align="right">2,908</td><td align="right">49.44</td><td align="right">43.24</td>
    <td align="right">79.37</td><td align="right">74.47</td><td align="right">97.34</td><td align="right">2,749</td><td align="right">54.30</td><td align="right">59.27</td>
  </tr>
  <tr>
    <td align="left">MV&#8209;GLMB&#8209;AB*</td>
    <td align="right">23.49</td><td align="right">29.37</td><td align="right"><ins>−4.29</ins></td><td align="right">6,533</td><td align="right">16.04</td><td align="right">21.94</td>
    <td align="right">42.19</td><td align="right">50.67</td><td align="right">53.42</td><td align="right">9,880</td><td align="right">54.24</td><td align="right">42.26</td>
    <td align="right">47.10</td><td align="right">54.50</td><td align="right">58.39</td><td align="right">13,341</td><td align="right">60.07</td><td align="right">46.82</td>
    <td align="right">56.86</td><td align="right">57.52</td><td align="right">68.93</td><td align="right">11,437</td><td align="right">66.64</td><td align="right">51.36</td>
  </tr>
  <tr>
    <td align="left">ReST&nbsp;[7]</td>
    <td align="right">21.36</td><td align="right">21.24</td><td align="right">−22.15</td><td align="right">27,594</td><td align="right">12.66</td><td align="right">12.47</td>
    <td align="right">36.29</td><td align="right">33.90</td><td align="right">41.32</td><td align="right">40,401</td><td align="right">42.40</td><td align="right">20.48</td>
    <td align="right">34.15</td><td align="right">28.36</td><td align="right">52.51</td><td align="right">56,029</td><td align="right">47.29</td><td align="right">16.24</td>
    <td align="right">54.01</td><td align="right">44.41</td><td align="right">73.36</td><td align="right">48,384</td><td align="right">52.17</td><td align="right">28.41</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right">28.95</td><td align="right">32.41</td><td align="right">−8.17</td><td align="right">2,034</td><td align="right"><strong>21.57</strong></td><td align="right">26.56</td>
    <td align="right">53.83</td><td align="right">59.50</td><td align="right">71.58</td><td align="right">2,456</td><td align="right">67.82</td><td align="right">51.10</td>
    <td align="right">56.30</td><td align="right">57.94</td><td align="right"><ins>82.55</ins></td><td align="right">2,857</td><td align="right">74.93</td><td align="right">50.86</td>
    <td align="right">83.78</td><td align="right">78.80</td><td align="right"><ins>99.63</ins></td><td align="right">671</td><td align="right"><ins>86.67</ins></td><td align="right"><ins>76.45</ins></td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right">28.91</td><td align="right">32.54</td><td align="right">−8.20</td><td align="right">2,075</td><td align="right"><ins>21.53</ins></td><td align="right">26.55</td>
    <td align="right">54.82</td><td align="right">61.39</td><td align="right"><ins>71.61</ins></td><td align="right">2,410</td><td align="right">67.80</td><td align="right">52.96</td>
    <td align="right">59.09</td><td align="right">62.24</td><td align="right"><strong>82.76</strong></td><td align="right">2406.33</td><td align="right"><ins>75.02</ins></td><td align="right">54.85</td>
    <td align="right"><strong>84.97</strong></td><td align="right">80.37</td><td align="right"><strong>99.65</strong></td><td align="right"><ins>636</ins></td><td align="right"><strong>86.83</strong></td><td align="right"><strong>78.24</strong></td>
  </tr>
</tbody>
</table>

## Notes

For fine-tuned YOLO26m, Ours (no co-evolution) uses seed 42. Ours (full model) reports the mean over seeds 42, 43 and 44. Both Ours variants with ChatGPT 6.3 detections on MultiviewX and MvMHAT use seed 42.

Bold and underlined scores mark the best and second-best methods for each metric within a dataset and input group. Higher is better for ↑ and lower is better for ↓. IDSW counts identity switches. GIDF1 denotes global IDF1.

All methods using pretrained YOLO11m share the same detections and original confidence scores. GT provides 2D boxes without identities or cross-view correspondences.

The ChatGPT 6.3 detections have no confidence scores. Trackers that require a score use 1.0. On MvMHAT, each set of boxes is reused for up to ten consecutive frames. On MultiviewX, GMT returned no valid tracks with ChatGPT 6.3 detections (—†).

On MvMHAT, UMPN and ReST use WILDTRACK weights and camera mappings estimated from matched identities in the MvMHAT training split.

MV‑GLMB‑AB* reports the mean over seeds 2026, 2027 and 2028 for ChatGPT 6.3 and YOLO26m. IDSW is rounded to the nearest integer after averaging. On MvMHAT, the method uses camera projections estimated from matched identities in the training split.

# Table III · 3D Tracking

## 3D-ZeF (05–08) [5]

SAM3 boxes are centered on the detected head points. The 3D matching threshold is 0.5 cm. Percentage metrics are averaged across the four sequences. IDSW and Frag are summed. Both Ours variants use seed 42 for SAM3. The BgDetector and GT results for Ours average three runs (seeds 42, 43 and 44).

<table>
<thead>
  <tr>
    <th rowspan="2" align="left">Method</th>
    <th colspan="8" align="center">SAM3<br><sub>Head F1 54.67% at 20 px</sub></th>
    <th colspan="8" align="center">BgDetector<br><sub>Offline detections in two views</sub></th>
    <th colspan="8" align="center">GT<br><sub>Anonymous head points and visible box sizes</sub></th>
  </tr>
  <tr>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">DetA↑</th><th align="right">AssA↑</th><th align="right">LocA↑</th><th align="right">Frag↓</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">DetA↑</th><th align="right">AssA↑</th><th align="right">LocA↑</th><th align="right">Frag↓</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">DetA↑</th><th align="right">AssA↑</th><th align="right">LocA↑</th><th align="right">Frag↓</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left">3D&#8209;ZeF&nbsp;[5]&nbsp;(ZeF&#8209;E95)</td>
    <td align="right">11.36</td><td align="right">15.35</td><td align="right">−25.24</td><td align="right">99</td><td align="right">16.71</td><td align="right">7.92</td><td align="right">70.15</td><td align="right">642</td>
    <td align="right"><strong>28.87</strong></td><td align="right"><strong>37.44</strong></td><td align="right">−1.5</td><td align="right">30</td><td align="right"><ins>30.76</ins></td><td align="right"><strong>27.48</strong></td><td align="right">70.04</td><td align="right">375</td>
    <td align="right"><ins>71.35</ins></td><td align="right"><ins>79.46</ins></td><td align="right"><ins>78.67</ins></td><td align="right">20</td><td align="right"><ins>78.97</ins></td><td align="right"><ins>65.49</ins></td><td align="right">96.61</td><td align="right">81</td>
  </tr>
  <tr>
    <td align="left">TrackFish3D&nbsp;[10]&nbsp;(public&nbsp;weights)</td>
    <td align="right">8.81</td><td align="right">9.40</td><td align="right">−21.03</td><td align="right">278</td><td align="right">16.89</td><td align="right">4.69</td><td align="right">72.23</td><td align="right">725</td>
    <td align="right">11.23</td><td align="right">9.20</td><td align="right">−27.18</td><td align="right">129</td><td align="right">20.06</td><td align="right">6.40</td><td align="right">67.58</td><td align="right">393</td>
    <td align="right">38.75</td><td align="right">39.84</td><td align="right">55.73</td><td align="right">131</td><td align="right">59.77</td><td align="right">25.58</td><td align="right">98.56</td><td align="right">163</td>
  </tr>
  <tr>
    <td align="left">OpenPTV&nbsp;[52]</td>
    <td align="right">0.99</td><td align="right">0.87</td><td align="right"><ins>1.24</ins></td><td align="right">199</td><td align="right">3.58</td><td align="right">0.32</td><td align="right"><ins>73.32</ins></td><td align="right">174</td>
    <td align="right">2.42</td><td align="right">1.64</td><td align="right">−1.29</td><td align="right">564</td><td align="right">14.69</td><td align="right">0.46</td><td align="right">70.08</td><td align="right">433</td>
    <td align="right">7.14</td><td align="right">4.05</td><td align="right">40.44</td><td align="right">879</td><td align="right">48.20</td><td align="right">1.11</td><td align="right"><strong>99.93</strong></td><td align="right">474</td>
  </tr>
  <tr>
    <td align="left">Braid&nbsp;[53]</td>
    <td align="right">1.92</td><td align="right">2.87</td><td align="right">−15.79</td><td align="right"><ins>19</ins></td><td align="right">1.87</td><td align="right">2.01</td><td align="right">68.56</td><td align="right"><ins>81</ins></td>
    <td align="right">3.14</td><td align="right">3.79</td><td align="right">−18.65</td><td align="right"><ins>5</ins></td><td align="right">3.08</td><td align="right">3.40</td><td align="right">66.96</td><td align="right"><strong>26</strong></td>
    <td align="right">6.88</td><td align="right">10.06</td><td align="right">−14.07</td><td align="right">28</td><td align="right">8.67</td><td align="right">5.78</td><td align="right">74.68</td><td align="right"><ins>37</ins></td>
  </tr>
  <tr>
    <td align="left">Flydra&nbsp;[54]</td>
    <td align="right">1.72</td><td align="right">2.26</td><td align="right">−19.10</td><td align="right"><strong>10</strong></td><td align="right">1.46</td><td align="right">2.12</td><td align="right">67.40</td><td align="right"><strong>39</strong></td>
    <td align="right">2.97</td><td align="right">3.33</td><td align="right">−43.33</td><td align="right"><strong>4</strong></td><td align="right">2.73</td><td align="right">3.61</td><td align="right">66.97</td><td align="right"><ins>27</ins></td>
    <td align="right">4.88</td><td align="right">8.06</td><td align="right">−45.90</td><td align="right"><ins>6</ins></td><td align="right">4.52</td><td align="right">5.33</td><td align="right">75.62</td><td align="right"><strong>20</strong></td>
  </tr>
  <tr>
    <td align="left">MyPTV&#8209;X<sup>*</sup></td>
    <td align="right">3.29</td><td align="right">3.56</td><td align="right">−0.62</td><td align="right">455</td><td align="right">10.82</td><td align="right">1.08</td><td align="right">72.87</td><td align="right">572</td>
    <td align="right">4.33</td><td align="right">6.15</td><td align="right"><ins>2.94</ins></td><td align="right">179</td><td align="right">10.22</td><td align="right">1.88</td><td align="right"><ins>72.99</ins></td><td align="right">218</td>
    <td align="right">37.05</td><td align="right">28.92</td><td align="right">76.59</td><td align="right">167</td><td align="right">77.73</td><td align="right">17.84</td><td align="right"><ins>99.91</ins></td><td align="right">160</td>
  </tr>
  <tr>
    <td align="left">RCDN&nbsp;(corrected)<sup>*</sup></td>
    <td align="right">12.32</td><td align="right">17.14</td><td align="right">−34.61</td><td align="right">191</td><td align="right">19.49</td><td align="right">8.03</td><td align="right">70.62</td><td align="right">1,376</td>
    <td align="right"><ins>24.16</ins></td><td align="right">30.66</td><td align="right">−14.62</td><td align="right">102</td><td align="right"><strong>31.55</strong></td><td align="right">19.56</td><td align="right">69.59</td><td align="right">758</td>
    <td align="right">55.22</td><td align="right">59.73</td><td align="right">67.78</td><td align="right">74</td><td align="right">72.52</td><td align="right">44.29</td><td align="right">97.54</td><td align="right">373</td>
  </tr>
  <tr>
    <td align="left">LabVisio&#8209;raw&nbsp;[55]</td>
    <td align="right">4.27</td><td align="right">5.59</td><td align="right">−1.07</td><td align="right">140</td><td align="right">7.02</td><td align="right">2.66</td><td align="right">72.65</td><td align="right">386</td>
    <td align="right">5.32</td><td align="right">6.19</td><td align="right">−6.12</td><td align="right">84</td><td align="right">6.98</td><td align="right">4.23</td><td align="right">67.89</td><td align="right">206</td>
    <td align="right">25.31</td><td align="right">30.94</td><td align="right">32.77</td><td align="right">121</td><td align="right">34.44</td><td align="right">20.35</td><td align="right">97.23</td><td align="right">197</td>
  </tr>
  <tr>
    <td align="left">proPTV<sup>*</sup></td>
    <td align="right">3.61</td><td align="right">5.11</td><td align="right"><strong>2.14</strong></td><td align="right">96</td><td align="right">7.18</td><td align="right">1.92</td><td align="right"><strong>73.33</strong></td><td align="right">159</td>
    <td align="right">11.81</td><td align="right">15.16</td><td align="right"><strong>4.92</strong></td><td align="right">96</td><td align="right">18.16</td><td align="right">7.78</td><td align="right">71.41</td><td align="right">178</td>
    <td align="right">36.42</td><td align="right">28.41</td><td align="right">72.90</td><td align="right">202</td><td align="right">73.68</td><td align="right">18.77</td><td align="right">97.61</td><td align="right">188</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right"><strong>16.97</strong></td><td align="right"><strong>21.48</strong></td><td align="right">−8.96</td><td align="right">100</td><td align="right"><ins>23.31</ins></td><td align="right"><strong>12.43</strong></td><td align="right">70.73</td><td align="right">1,169</td>
    <td align="right">23.74</td><td align="right">35.17</td><td align="right">2.30</td><td align="right">60</td><td align="right">28.27</td><td align="right">20.37</td><td align="right"><strong>74.79</strong></td><td align="right">439.67</td>
    <td align="right"><strong>86.68</strong></td><td align="right"><strong>94.15</strong></td><td align="right"><strong>88.85</strong></td><td align="right"><strong>0</strong></td><td align="right"><strong>86.43</strong></td><td align="right"><strong>86.92</strong></td><td align="right">95.36</td><td align="right">104</td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right"><ins>16.93</ins></td><td align="right"><ins>21.21</ins></td><td align="right">−8.73</td><td align="right">107</td><td align="right"><strong>23.38</strong></td><td align="right"><ins>12.33</ins></td><td align="right">70.74</td><td align="right">1,168</td>
    <td align="right">23.86</td><td align="right"><ins>35.56</ins></td><td align="right">2.27</td><td align="right">59</td><td align="right">28.31</td><td align="right"><ins>20.53</ins></td><td align="right"><strong>74.79</strong></td><td align="right">442</td>
    <td align="right"><strong>86.68</strong></td><td align="right"><strong>94.15</strong></td><td align="right"><strong>88.85</strong></td><td align="right"><strong>0</strong></td><td align="right"><strong>86.43</strong></td><td align="right"><strong>86.92</strong></td><td align="right">95.36</td><td align="right">104</td>
  </tr>
</tbody>
</table>

For proPTV<sup>*</sup>, sequence 08 was used during development and is included in the four-sequence average.

# Table IV · Multi-View Multi-Object Tracking Performance on GMVMOT

The IV.2 test split covers the last 30% of each of 448 sequences, with 108,870 synchronized time steps across six cameras (653,220 camera frames). Detection inputs are ordered by box F1 at IoU ≥ 0.50, followed by anonymous ground-truth boxes. Both detectors use image size 960 and a confidence threshold of 0.25.

Ours uses seed 42. The 2D and 3D full models share the same [pretrained YOLO11m detections](../detections/gmvmot-yolo11m/). Both 3D variants use the same inference pipeline for the official DET1 input, the [fine-tuned YOLO26m detections](../detections/gmvmot-yolo26m/).

[YOLO11m tracks and metrics](gmvmot-ours-yolo11m/) · [Test ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-ours-yolo11m-seed42/GMVMOT_pretrained_YOLO11m_Ours_42_test.zip) · [Validation ZIP](https://github.com/MinghaoChen-commit/GMVMOT/releases/download/gmvmot-iv2-ours-yolo11m-seed42/GMVMOT_pretrained_YOLO11m_Ours_42_val.zip) · [Results by category and sequence](gmvmot.md)

OpenPTV<sup>*</sup> uses three stereo pairs. After validation, only YOLO26m test sequence S0076 used the OpenPTV Python forward tracker to link native stereo reconstructions. GT results are unchanged.

Flydra<sup>*</sup> uses a six-camera reference rig with a depth approximation for camera translation. After validation, only YOLO26m test sequences S0317 and S0365 were reprocessed as continuous streams with the same Kalman model. GT results are unchanged.

In Table IV, CrossMOT and MvMHAT predictions with a negative width or height retain their original IDs and count as false positives with zero IoU. This rule applies to both GT and DET.

<table>
<thead>
  <tr>
    <th rowspan="2" align="left">Method</th>
    <th colspan="6" align="center">Pretrained YOLO11m · Box F1 41.96%</th>
    <th colspan="6" align="center">Fine-tuned YOLO26m · Box F1 94.17%</th>
    <th colspan="6" align="center">Ground-truth boxes (GT)</th>
  </tr>
  <tr>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
    <th align="right">HOTA↑</th><th align="right">IDF1↑</th><th align="right">MOTA↑</th><th align="right">IDSW↓</th><th align="right">Pair&#8209;F1↑</th><th align="right">GIDF1↑</th>
  </tr>
</thead>
<tbody>
  <tr><th colspan="19" align="left">(a) 2D tracking methods</th></tr>
  <tr>
    <td align="left">CrossMOT&nbsp;[36]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>62.23</ins></td><td align="right"><ins>69.40</ins></td><td align="right"><ins>79.02</ins></td><td align="right">523,091</td><td align="right">0.135</td><td align="right">17.39</td>
    <td align="right"><ins>73.90</ins></td><td align="right"><ins>80.34</ins></td><td align="right"><ins>90.69</ins></td><td align="right">345,913</td><td align="right">0.195</td><td align="right"><ins>20.02</ins></td>
  </tr>
  <tr>
    <td align="left">GMT&nbsp;[14]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">13.63</td><td align="right">12.07</td><td align="right">5.82</td><td align="right"><strong>228,605</strong></td><td align="right"><ins>2.06</ins></td><td align="right">3.07</td>
    <td align="right">14.64</td><td align="right">12.69</td><td align="right">5.65</td><td align="right"><strong>152,439</strong></td><td align="right"><ins>2.07</ins></td><td align="right">3.18</td>
  </tr>
  <tr>
    <td align="left">MvMHAT&nbsp;[4]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">55.79</td><td align="right">61.59</td><td align="right">64.58</td><td align="right"><ins>390,395</ins></td><td align="right">0.11</td><td align="right"><ins>17.51</ins></td>
    <td align="right">73.73</td><td align="right">80.25</td><td align="right">90.67</td><td align="right"><ins>251,793</ins></td><td align="right">0.15</td><td align="right">19.88</td>
  </tr>
  <tr>
    <td align="left">MvMHAT++&nbsp;[13]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
  </tr>
  <tr>
    <td align="left">UMPN&nbsp;[15]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
  </tr>
  <tr>
    <td align="left">ReST&nbsp;[7]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right">32.69</td><td align="right">34.75</td><td align="right">20.19</td><td align="right">244,298</td><td align="right">13.52</td><td align="right">21.81</td>
    <td align="right"><strong>69.00</strong></td><td align="right"><strong>69.77</strong></td><td align="right"><strong>83.56</strong></td><td align="right">1,029,575</td><td align="right"><strong>57.31</strong></td><td align="right"><strong>48.69</strong></td>
    <td align="right"><strong>85.80</strong></td><td align="right"><strong>82.19</strong></td><td align="right"><strong>96.55</strong></td><td align="right">660,329</td><td align="right"><strong>67.75</strong></td><td align="right"><strong>62.22</strong></td>
  </tr>
  <tr><th colspan="19" align="left">(b) 3D tracking methods</th></tr>
  <tr>
    <td align="left">3D&#8209;ZeF&nbsp;[5]&nbsp;(ZeF&#8209;E95)</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">16.81</td><td align="right">17.58</td><td align="right">7.21</td><td align="right"><strong>10,242</strong></td><td align="right">4.32</td><td align="right">9.49</td>
    <td align="right">71.57</td><td align="right">72.19</td><td align="right"><ins>73.71</ins></td><td align="right"><ins>68,222</ins></td><td align="right">22.80</td><td align="right">37.19</td>
  </tr>
  <tr>
    <td align="left">TrackFish3D&nbsp;[10]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">2.56</td><td align="right">2.40</td><td align="right">1.57</td><td align="right">234,815</td><td align="right">0.39</td><td align="right">1.20</td>
    <td align="right">3.65</td><td align="right">3.26</td><td align="right">2.84</td><td align="right">122,931</td><td align="right">0.51</td><td align="right">1.85</td>
  </tr>
  <tr>
    <td align="left">OpenPTV<sup>*</sup>&nbsp;[52]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">6.48</td><td align="right">5.49</td><td align="right">2.95</td><td align="right"><ins>49,124</ins></td><td align="right">1.84</td><td align="right">2.21</td>
    <td align="right">8.63</td><td align="right">7.53</td><td align="right">3.47</td><td align="right"><strong>45,021</strong></td><td align="right">2.17</td><td align="right">3.00</td>
  </tr>
  <tr>
    <td align="left">Braid&nbsp;[53]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">14.63</td><td align="right">15.23</td><td align="right">8.15</td><td align="right">109,473</td><td align="right">13.73</td><td align="right">12.23</td>
    <td align="right">19.34</td><td align="right">20.02</td><td align="right">12.56</td><td align="right">108,330</td><td align="right">19.99</td><td align="right">18.30</td>
  </tr>
  <tr>
    <td align="left">Flydra<sup>*</sup>&nbsp;[54]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">34.88</td><td align="right">37.62</td><td align="right">40.30</td><td align="right">341,367</td><td align="right"><ins>37.56</ins></td><td align="right">38.03</td>
    <td align="right">41.24</td><td align="right">42.02</td><td align="right">45.82</td><td align="right">333,984</td><td align="right">41.25</td><td align="right">41.06</td>
  </tr>
  <tr>
    <td align="left">LabVisio&#8209;raw&nbsp;[55]</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right">34.64</td><td align="right">36.69</td><td align="right">24.22</td><td align="right">297,095</td><td align="right">31.82</td><td align="right">26.59</td>
    <td align="right">38.58</td><td align="right">38.53</td><td align="right">26.81</td><td align="right">337,285</td><td align="right">35.39</td><td align="right">28.66</td>
  </tr>
  <tr>
    <td align="left">Ours&nbsp;(no&nbsp;co&#8209;evolution)</td>
    <td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td><td align="right">—</td>
    <td align="right"><ins>76.10</ins></td><td align="right"><ins>83.57</ins></td><td align="right"><ins>81.08</ins></td><td align="right">416,890</td><td align="right"><strong>86.58</strong></td><td align="right"><ins>79.18</ins></td>
    <td align="right"><strong>90.75</strong></td><td align="right"><strong>91.16</strong></td><td align="right"><strong>93.21</strong></td><td align="right">168,470</td><td align="right"><strong>96.40</strong></td><td align="right"><strong>90.36</strong></td>
  </tr>
  <tr>
    <td align="left"><strong>Ours&nbsp;(full&nbsp;model)</strong></td>
    <td align="right">31.11</td><td align="right">35.22</td><td align="right">17.42</td><td align="right">285,316</td><td align="right">21.39</td><td align="right">25.07</td>
    <td align="right"><strong>76.11</strong></td><td align="right"><strong>83.58</strong></td><td align="right"><strong>81.10</strong></td><td align="right">415,958</td><td align="right"><strong>86.58</strong></td><td align="right"><strong>79.22</strong></td>
    <td align="right"><ins>90.73</ins></td><td align="right"><ins>91.14</ins></td><td align="right"><strong>93.21</strong></td><td align="right">169,306</td><td align="right"><ins>96.39</ins></td><td align="right"><ins>90.33</ins></td>
  </tr>
</tbody>
</table>

Scores are percentages except IDSW, which counts identity switches. GIDF1 denotes global IDF1. Bold and underlined values indicate the best and second-best scores within each input and tracking section where multiple methods have results. A dash (—) marks an unreported score.
