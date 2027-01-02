# Table II · Multi-View 2D Tracking · Compact view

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
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left"><sub>CrossMOT&nbsp;[36]</sub></td>
    <td align="right"><sub>36.10</sub></td><td align="right"><sub>44.54</sub></td><td align="right"><sub>10.18</sub></td><td align="right"><sub>97</sub></td><td align="right"><sub>13.67</sub></td><td align="right"><sub>26.37</sub></td>
    <td align="right"><sub>32.37</sub></td><td align="right"><sub>40.65</sub></td><td align="right"><sub>−4.94</sub></td><td align="right"><sub>143</sub></td><td align="right"><sub>12.44</sub></td><td align="right"><sub>23.52</sub></td>
    <td align="right"><sub>44.19</sub></td><td align="right"><sub><strong>55.24</strong></sub></td><td align="right"><sub>37.99</sub></td><td align="right"><sub>270</sub></td><td align="right"><sub>14.24</sub></td><td align="right"><sub>28.90</sub></td>
    <td align="right"><sub>64.74</sub></td><td align="right"><sub>75.69</sub></td><td align="right"><sub>54</sub></td><td align="right"><sub>130</sub></td><td align="right"><sub>30.41</sub></td><td align="right"><sub>41.69</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>31.48</sub></td><td align="right"><sub>34.85</sub></td><td align="right"><sub><ins>23.04</ins></sub></td><td align="right"><sub><strong>25</strong></sub></td><td align="right"><sub>17.95</sub></td><td align="right"><sub>30.84</sub></td>
    <td align="right"><sub>33.45</sub></td><td align="right"><sub>43.40</sub></td><td align="right"><sub>30.03</sub></td><td align="right"><sub><ins>47</ins></sub></td><td align="right"><sub>25.15</sub></td><td align="right"><sub>42.09</sub></td>
    <td align="right"><sub>42.73</sub></td><td align="right"><sub>52.23</sub></td><td align="right"><sub>41.02</sub></td><td align="right"><sub>82</sub></td><td align="right"><sub>37.99</sub></td><td align="right"><sub><ins>50.59</ins></sub></td>
    <td align="right"><sub>54.16</sub></td><td align="right"><sub>55.04</sub></td><td align="right"><sub>47.56</sub></td><td align="right"><sub>157</sub></td><td align="right"><sub>51.08</sub></td><td align="right"><sub>51.71</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub>34.87</sub></td><td align="right"><sub>41.93</sub></td><td align="right"><sub>12.70</sub></td><td align="right"><sub><ins>89</ins></sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>15.12</sub></td>
    <td align="right"><sub>15.24</sub></td><td align="right"><sub>16.34</sub></td><td align="right"><sub>8.90</sub></td><td align="right"><sub>54</sub></td><td align="right"><sub>0.10</sub></td><td align="right"><sub>11.17</sub></td>
    <td align="right"><sub>16.86</sub></td><td align="right"><sub>15.18</sub></td><td align="right"><sub>10.59</sub></td><td align="right"><sub><ins>54</ins></sub></td><td align="right"><sub>0.07</sub></td><td align="right"><sub>9.71</sub></td>
    <td align="right"><sub>59.08</sub></td><td align="right"><sub>62.96</sub></td><td align="right"><sub>60.83</sub></td><td align="right"><sub>187</sub></td><td align="right"><sub>0.05</sub></td><td align="right"><sub>16.30</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub>36.49</sub></td><td align="right"><sub>44.76</sub></td><td align="right"><sub>10.67</sub></td><td align="right"><sub>115</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>15.83</sub></td>
    <td align="right"><sub>21.34</sub></td><td align="right"><sub>24.72</sub></td><td align="right"><sub>12.73</sub></td><td align="right"><sub><strong>26</strong></sub></td><td align="right"><sub>0.13</sub></td><td align="right"><sub>17.35</sub></td>
    <td align="right"><sub>24.86</sub></td><td align="right"><sub>24.59</sub></td><td align="right"><sub>15.01</sub></td><td align="right"><sub><strong>37</strong></sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>15.32</sub></td>
    <td align="right"><sub>63.42</sub></td><td align="right"><sub>72.79</sub></td><td align="right"><sub>67.07</sub></td><td align="right"><sub>224</sub></td><td align="right"><sub>2.84</sub></td><td align="right"><sub>19.90</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub><strong>41.53</strong></sub></td><td align="right"><sub><strong>51.38</strong></sub></td><td align="right"><sub>17.78</sub></td><td align="right"><sub>112</sub></td><td align="right"><sub>27.23</sub></td><td align="right"><sub><strong>44.60</strong></sub></td>
    <td align="right"><sub>32.79</sub></td><td align="right"><sub>43.98</sub></td><td align="right"><sub>27.11</sub></td><td align="right"><sub>103</sub></td><td align="right"><sub>19.76</sub></td><td align="right"><sub>42.16</sub></td>
    <td align="right"><sub>38.79</sub></td><td align="right"><sub>47.68</sub></td><td align="right"><sub>36.43</sub></td><td align="right"><sub>127</sub></td><td align="right"><sub>26.18</sub></td><td align="right"><sub>46.17</sub></td>
    <td align="right"><sub>94.51</sub></td><td align="right"><sub>94.11</sub></td><td align="right"><sub>97.36</sub></td><td align="right"><sub>115</sub></td><td align="right"><sub>91.60</sub></td><td align="right"><sub>91.64</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MV&#8209;GLMB&#8209;AB*</sub></td>
    <td align="right"><sub>33.82</sub></td><td align="right"><sub>43.16</sub></td><td align="right"><sub><strong>26.86</strong></sub></td><td align="right"><sub>406</sub></td><td align="right"><sub>24.36</sub></td><td align="right"><sub>40.39</sub></td>
    <td align="right"><sub>34.28</sub></td><td align="right"><sub>46.31</sub></td><td align="right"><sub><strong>35.81</strong></sub></td><td align="right"><sub>535</sub></td><td align="right"><sub>32.04</sub></td><td align="right"><sub>42.29</sub></td>
    <td align="right"><sub>38.98</sub></td><td align="right"><sub>48.41</sub></td><td align="right"><sub>38.74</sub></td><td align="right"><sub>1,082</sub></td><td align="right"><sub>37.50</sub></td><td align="right"><sub>45.54</sub></td>
    <td align="right"><sub>64.53</sub></td><td align="right"><sub>67.77</sub></td><td align="right"><sub>74.92</sub></td><td align="right"><sub>833</sub></td><td align="right"><sub>66.37</sub></td><td align="right"><sub>64.43</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>37.22</sub></td><td align="right"><sub>43.01</sub></td><td align="right"><sub>11.95</sub></td><td align="right"><sub>334</sub></td><td align="right"><sub><ins>30.79</ins></sub></td><td align="right"><sub>38.74</sub></td>
    <td align="right"><sub>35.67</sub></td><td align="right"><sub>44.52</sub></td><td align="right"><sub>−4.75</sub></td><td align="right"><sub>459</sub></td><td align="right"><sub>45.92</sub></td><td align="right"><sub>44.28</sub></td>
    <td align="right"><sub>19.81</sub></td><td align="right"><sub>15.01</sub></td><td align="right"><sub>−12.54</sub></td><td align="right"><sub>3,399</sub></td><td align="right"><sub>51.58</sub></td><td align="right"><sub>13.24</sub></td>
    <td align="right"><sub>95.48</sub></td><td align="right"><sub>94.39</sub></td><td align="right"><sub>98.25</sub></td><td align="right"><sub>89</sub></td><td align="right"><sub><ins>99.95</ins></sub></td><td align="right"><sub>94.35</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>38.893</sub></td><td align="right"><sub>45.740</sub></td><td align="right"><sub>13.312</sub></td><td align="right"><sub>281.667</sub></td><td align="right"><sub>30.627</sub></td><td align="right"><sub>41.427</sub></td>
    <td align="right"><sub><ins>42.54</ins></sub></td><td align="right"><sub><ins>57.46</ins></sub></td><td align="right"><sub>30.16</sub></td><td align="right"><sub>255</sub></td><td align="right"><sub><ins>46.74</ins></sub></td><td align="right"><sub><ins>57.89</ins></sub></td>
    <td align="right"><sub><ins>46.52</ins></sub></td><td align="right"><sub>51.74</sub></td><td align="right"><sub><ins>41.95</ins></sub></td><td align="right"><sub>863</sub></td><td align="right"><sub><ins>56.17</ins></sub></td><td align="right"><sub>49.97</sub></td>
    <td align="right"><sub><ins>99.39</ins></sub></td><td align="right"><sub><ins>99.47</ins></sub></td><td align="right"><sub><ins>99.62</ins></sub></td><td align="right"><sub><ins>19</ins></sub></td><td align="right"><sub><strong>100</strong></sub></td><td align="right"><sub><ins>99.41</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub><ins>39.255</ins></sub></td><td align="right"><sub><ins>46.484</ins></sub></td><td align="right"><sub>13.641</sub></td><td align="right"><sub>262.333</sub></td><td align="right"><sub><strong>31.124</strong></sub></td><td align="right"><sub><ins>42.230</ins></sub></td>
    <td align="right"><sub><strong>42.69</strong></sub></td><td align="right"><sub><strong>57.87</strong></sub></td><td align="right"><sub><ins>30.20</ins></sub></td><td align="right"><sub>237</sub></td><td align="right"><sub><strong>47.14</strong></sub></td><td align="right"><sub><strong>58.59</strong></sub></td>
    <td align="right"><sub><strong>47.12</strong></sub></td><td align="right"><sub><ins>53.28</ins></sub></td><td align="right"><sub><strong>43.97</strong></sub></td><td align="right"><sub>824.67</sub></td><td align="right"><sub><strong>57.98</strong></sub></td><td align="right"><sub><strong>50.80</strong></sub></td>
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
    <td align="right"><sub>6.60</sub></td><td align="right"><sub>5.60</sub></td><td align="right"><sub>−39.34</sub></td><td align="right"><sub>691</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>2.87</sub></td>
    <td align="right"><sub>18.17</sub></td><td align="right"><sub>25.03</sub></td><td align="right"><sub>−1.58</sub></td><td align="right"><sub>847</sub></td><td align="right"><sub>4.12</sub></td><td align="right"><sub>12.79</sub></td>
    <td align="right"><sub>27.18</sub></td><td align="right"><sub>35.46</sub></td><td align="right"><sub>22.99</sub></td><td align="right"><sub>1,245</sub></td><td align="right"><sub>12.38</sub></td><td align="right"><sub>20.72</sub></td>
    <td align="right"><sub>31.69</sub></td><td align="right"><sub>40.37</sub></td><td align="right"><sub>31.81</sub></td><td align="right"><sub>1,362</sub></td><td align="right"><sub>12.37</sub></td><td align="right"><sub>21.77</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>—†</sub></td><td align="right"><sub>—†</sub></td><td align="right"><sub>—†</sub></td><td align="right"><sub>—†</sub></td><td align="right"><sub>—†</sub></td><td align="right"><sub>—†</sub></td>
    <td align="right"><sub><strong>35.88</strong></sub></td><td align="right"><sub><strong>51.66</strong></sub></td><td align="right"><sub><strong>42.26</strong></sub></td><td align="right"><sub><ins>226</ins></sub></td><td align="right"><sub>38.03</sub></td><td align="right"><sub><strong>50.33</strong></sub></td>
    <td align="right"><sub><strong>65.37</strong></sub></td><td align="right"><sub><strong>75.95</strong></sub></td><td align="right"><sub><strong>72.23</strong></sub></td><td align="right"><sub><strong>291</strong></sub></td><td align="right"><sub><strong>71.76</strong></sub></td><td align="right"><sub><strong>75.90</strong></sub></td>
    <td align="right"><sub>77.32</sub></td><td align="right"><sub>79.25</sub></td><td align="right"><sub>79.96</sub></td><td align="right"><sub><ins>375</ins></sub></td><td align="right"><sub>80.60</sub></td><td align="right"><sub>79.16</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub>6.36</sub></td><td align="right"><sub>6.41</sub></td><td align="right"><sub><ins>−16.11</ins></sub></td><td align="right"><sub><strong>323</strong></sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>2.97</sub></td>
    <td align="right"><sub>11.52</sub></td><td align="right"><sub>14.45</sub></td><td align="right"><sub>6.32</sub></td><td align="right"><sub><strong>189</strong></sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>6.97</sub></td>
    <td align="right"><sub>19.34</sub></td><td align="right"><sub>25.04</sub></td><td align="right"><sub>13.77</sub></td><td align="right"><sub><ins>675</ins></sub></td><td align="right"><sub>0.03</sub></td><td align="right"><sub>9.68</sub></td>
    <td align="right"><sub>26.17</sub></td><td align="right"><sub>31.52</sub></td><td align="right"><sub>18.67</sub></td><td align="right"><sub>1,174</sub></td><td align="right"><sub>0.01</sub></td><td align="right"><sub>11.47</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub>8.01</sub></td><td align="right"><sub>7.67</sub></td><td align="right"><sub>−29.20</sub></td><td align="right"><sub><ins>513</ins></sub></td><td align="right"><sub>0.17</sub></td><td align="right"><sub>3.97</sub></td>
    <td align="right"><sub>15.87</sub></td><td align="right"><sub>21.20</sub></td><td align="right"><sub>9.08</sub></td><td align="right"><sub>239</sub></td><td align="right"><sub>5.55</sub></td><td align="right"><sub>16.62</sub></td>
    <td align="right"><sub>32.37</sub></td><td align="right"><sub>45.55</sub></td><td align="right"><sub>32.14</sub></td><td align="right"><sub>802</sub></td><td align="right"><sub>25.54</sub></td><td align="right"><sub>38.25</sub></td>
    <td align="right"><sub>41.98</sub></td><td align="right"><sub>55.92</sub></td><td align="right"><sub>46.67</sub></td><td align="right"><sub>1,134</sub></td><td align="right"><sub>34.45</sub></td><td align="right"><sub>44.70</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub>8.82</sub></td><td align="right"><sub><strong>9.37</strong></sub></td><td align="right"><sub>−24.09</sub></td><td align="right"><sub>843</sub></td><td align="right"><sub><ins>0.92</ins></sub></td><td align="right"><sub><strong>5.28</strong></sub></td>
    <td align="right"><sub>28.84</sub></td><td align="right"><sub>41.23</sub></td><td align="right"><sub>31.31</sub></td><td align="right"><sub>514</sub></td><td align="right"><sub>27.36</sub></td><td align="right"><sub>38.42</sub></td>
    <td align="right"><sub>52.48</sub></td><td align="right"><sub>59.18</sub></td><td align="right"><sub><ins>62.68</ins></sub></td><td align="right"><sub>923</sub></td><td align="right"><sub>54.34</sub></td><td align="right"><sub>56.78</sub></td>
    <td align="right"><sub>90.23</sub></td><td align="right"><sub>87.88</sub></td><td align="right"><sub><strong>98.33</strong></sub></td><td align="right"><sub><strong>164</strong></sub></td><td align="right"><sub>81.98</sub></td><td align="right"><sub>80.42</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MV&#8209;GLMB&#8209;AB*</sub></td>
    <td align="right"><sub>7.59</sub></td><td align="right"><sub>7.09</sub></td><td align="right"><sub><strong>−14.44</strong></sub></td><td align="right"><sub>615</sub></td><td align="right"><sub><strong>1.51</strong></sub></td><td align="right"><sub><ins>4.90</ins></sub></td>
    <td align="right"><sub>30.86</sub></td><td align="right"><sub><ins>42.39</ins></sub></td><td align="right"><sub><ins>38.95</ins></sub></td><td align="right"><sub>2,005</sub></td><td align="right"><sub>34.58</sub></td><td align="right"><sub><ins>40.68</ins></sub></td>
    <td align="right"><sub>48.37</sub></td><td align="right"><sub>54.05</sub></td><td align="right"><sub>58.16</sub></td><td align="right"><sub>2,405</sub></td><td align="right"><sub>52.56</sub></td><td align="right"><sub>52.63</sub></td>
    <td align="right"><sub>63.87</sub></td><td align="right"><sub>65.32</sub></td><td align="right"><sub>73.36</sub></td><td align="right"><sub>2,228</sub></td><td align="right"><sub>67</sub></td><td align="right"><sub>64.26</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>7.07</sub></td><td align="right"><sub>3.83</sub></td><td align="right"><sub>−41.78</sub></td><td align="right"><sub>2,030</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>0.92</sub></td>
    <td align="right"><sub>12.57</sub></td><td align="right"><sub>4.44</sub></td><td align="right"><sub>−26.06</sub></td><td align="right"><sub>8,051</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>0.85</sub></td>
    <td align="right"><sub>17.74</sub></td><td align="right"><sub>4.60</sub></td><td align="right"><sub>−3.78</sub></td><td align="right"><sub>10,785</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>0.84</sub></td>
    <td align="right"><sub>21.25</sub></td><td align="right"><sub>4.53</sub></td><td align="right"><sub>4.47</sub></td><td align="right"><sub>12,568</sub></td><td align="right"><sub>0</sub></td><td align="right"><sub>0.81</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub><ins>9.13</ins></sub></td><td align="right"><sub>8.17</sub></td><td align="right"><sub>−37.24</sub></td><td align="right"><sub>1,428</sub></td><td align="right"><sub>0.32</sub></td><td align="right"><sub>3.62</sub></td>
    <td align="right"><sub>31.03</sub></td><td align="right"><sub>39.21</sub></td><td align="right"><sub>29.48</sub></td><td align="right"><sub>2,649</sub></td><td align="right"><sub><ins>45.80</ins></sub></td><td align="right"><sub>37.14</sub></td>
    <td align="right"><sub>54.25</sub></td><td align="right"><sub>57.11</sub></td><td align="right"><sub>58.06</sub></td><td align="right"><sub>2,766</sub></td><td align="right"><sub>70.63</sub></td><td align="right"><sub>56.05</sub></td>
    <td align="right"><sub><ins>90.65</ins></sub></td><td align="right"><sub><ins>88.47</ins></sub></td><td align="right"><sub>94.98</sub></td><td align="right"><sub>660</sub></td><td align="right"><sub><strong>93.56</strong></sub></td><td align="right"><sub><ins>87.33</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub><strong>9.16</strong></sub></td><td align="right"><sub><ins>8.27</ins></sub></td><td align="right"><sub>−37.38</sub></td><td align="right"><sub>1,445</sub></td><td align="right"><sub>0.48</sub></td><td align="right"><sub>3.80</sub></td>
    <td align="right"><sub><ins>31.61</ins></sub></td><td align="right"><sub>40.42</sub></td><td align="right"><sub>30.11</sub></td><td align="right"><sub>2,569</sub></td><td align="right"><sub><strong>46</strong></sub></td><td align="right"><sub>38.54</sub></td>
    <td align="right"><sub><ins>58.12</ins></sub></td><td align="right"><sub><ins>62.57</ins></sub></td><td align="right"><sub>61.74</sub></td><td align="right"><sub>2283.67</sub></td><td align="right"><sub><ins>70.76</ins></sub></td><td align="right"><sub><ins>61.65</ins></sub></td>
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
    <td align="right"><sub>30.01</sub></td><td align="right"><sub>35.62</sub></td><td align="right"><sub>−9.20</sub></td><td align="right"><sub>2,299</sub></td><td align="right"><sub>15.41</sub></td><td align="right"><sub><ins>27.01</ins></sub></td>
    <td align="right"><sub>54.17</sub></td><td align="right"><sub>61.47</sub></td><td align="right"><sub>61.40</sub></td><td align="right"><sub>2,352</sub></td><td align="right"><sub><ins>69.12</ins></sub></td><td align="right"><sub>50.99</sub></td>
    <td align="right"><sub>63.32</sub></td><td align="right"><sub>71.35</sub></td><td align="right"><sub>80.67</sub></td><td align="right"><sub>2,334</sub></td><td align="right"><sub>74.44</sub></td><td align="right"><sub>61.11</sub></td>
    <td align="right"><sub>82.24</sub></td><td align="right"><sub>83.58</sub></td><td align="right"><sub>96.70</sub></td><td align="right"><sub>1,465</sub></td><td align="right"><sub>81.04</sub></td><td align="right"><sub>76.29</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>21.83</sub></td><td align="right"><sub>30.95</sub></td><td align="right"><sub><strong>26.93</strong></sub></td><td align="right"><sub><strong>1,318</strong></sub></td><td align="right"><sub>17.29</sub></td><td align="right"><sub>25.87</sub></td>
    <td align="right"><sub><strong>64.24</strong></sub></td><td align="right"><sub><strong>76.56</strong></sub></td><td align="right"><sub><strong>73.82</strong></sub></td><td align="right"><sub>1,554</sub></td><td align="right"><sub><strong>72.24</strong></sub></td><td align="right"><sub><strong>67.75</strong></sub></td>
    <td align="right"><sub><strong>70.01</strong></sub></td><td align="right"><sub><strong>79.70</strong></sub></td><td align="right"><sub>82.19</sub></td><td align="right"><sub>1,884</sub></td><td align="right"><sub><strong>76.75</strong></sub></td><td align="right"><sub><strong>72.65</strong></sub></td>
    <td align="right"><sub>80.60</sub></td><td align="right"><sub>79.73</sub></td><td align="right"><sub>90.11</sub></td><td align="right"><sub>1,547</sub></td><td align="right"><sub>79.56</sub></td><td align="right"><sub>73.34</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub><strong>32.41</strong></sub></td><td align="right"><sub><strong>38.51</strong></sub></td><td align="right"><sub>−7.98</sub></td><td align="right"><sub><ins>1,570</ins></sub></td><td align="right"><sub>5.55</sub></td><td align="right"><sub>21.44</sub></td>
    <td align="right"><sub>52.70</sub></td><td align="right"><sub>62.45</sub></td><td align="right"><sub>63.28</sub></td><td align="right"><sub><strong>950</strong></sub></td><td align="right"><sub>27.67</sub></td><td align="right"><sub>37.45</sub></td>
    <td align="right"><sub>60.24</sub></td><td align="right"><sub>68.06</sub></td><td align="right"><sub>73.14</sub></td><td align="right"><sub><strong>870</strong></sub></td><td align="right"><sub>26.29</sub></td><td align="right"><sub>40.77</sub></td>
    <td align="right"><sub><ins>84.65</ins></sub></td><td align="right"><sub><ins>84.05</ins></sub></td><td align="right"><sub>98.79</sub></td><td align="right"><sub><strong>334</strong></sub></td><td align="right"><sub>34.76</sub></td><td align="right"><sub>50.65</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub><ins>30.12</ins></sub></td><td align="right"><sub><ins>36.16</ins></sub></td><td align="right"><sub>−9.02</sub></td><td align="right"><sub>2,279</sub></td><td align="right"><sub>19.93</sub></td><td align="right"><sub><strong>29.10</strong></sub></td>
    <td align="right"><sub><ins>54.91</ins></sub></td><td align="right"><sub><ins>67.18</ins></sub></td><td align="right"><sub>62.86</sub></td><td align="right"><sub><ins>1,212</ins></sub></td><td align="right"><sub>61.03</sub></td><td align="right"><sub><ins>58.45</ins></sub></td>
    <td align="right"><sub><ins>63.47</ins></sub></td><td align="right"><sub><ins>73.98</ins></sub></td><td align="right"><sub>73.08</sub></td><td align="right"><sub><ins>1,041</ins></sub></td><td align="right"><sub>60.44</sub></td><td align="right"><sub><ins>61.59</ins></sub></td>
    <td align="right"><sub>83.17</sub></td><td align="right"><sub><strong>84.91</strong></sub></td><td align="right"><sub>97.80</sub></td><td align="right"><sub>1,088</sub></td><td align="right"><sub>76.14</sub></td><td align="right"><sub>74.79</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub>29.21</sub></td><td align="right"><sub>32.64</sub></td><td align="right"><sub>−8.73</sub></td><td align="right"><sub>3,008</sub></td><td align="right"><sub>11.24</sub></td><td align="right"><sub>22.71</sub></td>
    <td align="right"><sub>51.75</sub></td><td align="right"><sub>57.66</sub></td><td align="right"><sub>69.63</sub></td><td align="right"><sub>2,414</sub></td><td align="right"><sub>42.42</sub></td><td align="right"><sub>40.81</sub></td>
    <td align="right"><sub>54.28</sub></td><td align="right"><sub>57.53</sub></td><td align="right"><sub>77.39</sub></td><td align="right"><sub>2,908</sub></td><td align="right"><sub>49.44</sub></td><td align="right"><sub>43.24</sub></td>
    <td align="right"><sub>79.37</sub></td><td align="right"><sub>74.47</sub></td><td align="right"><sub>97.34</sub></td><td align="right"><sub>2,749</sub></td><td align="right"><sub>54.30</sub></td><td align="right"><sub>59.27</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MV&#8209;GLMB&#8209;AB*</sub></td>
    <td align="right"><sub>23.49</sub></td><td align="right"><sub>29.37</sub></td><td align="right"><sub><ins>−4.29</ins></sub></td><td align="right"><sub>6,533</sub></td><td align="right"><sub>16.04</sub></td><td align="right"><sub>21.94</sub></td>
    <td align="right"><sub>42.19</sub></td><td align="right"><sub>50.67</sub></td><td align="right"><sub>53.42</sub></td><td align="right"><sub>9,880</sub></td><td align="right"><sub>54.24</sub></td><td align="right"><sub>42.26</sub></td>
    <td align="right"><sub>47.10</sub></td><td align="right"><sub>54.50</sub></td><td align="right"><sub>58.39</sub></td><td align="right"><sub>13,341</sub></td><td align="right"><sub>60.07</sub></td><td align="right"><sub>46.82</sub></td>
    <td align="right"><sub>56.86</sub></td><td align="right"><sub>57.52</sub></td><td align="right"><sub>68.93</sub></td><td align="right"><sub>11,437</sub></td><td align="right"><sub>66.64</sub></td><td align="right"><sub>51.36</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>21.36</sub></td><td align="right"><sub>21.24</sub></td><td align="right"><sub>−22.15</sub></td><td align="right"><sub>27,594</sub></td><td align="right"><sub>12.66</sub></td><td align="right"><sub>12.47</sub></td>
    <td align="right"><sub>36.29</sub></td><td align="right"><sub>33.90</sub></td><td align="right"><sub>41.32</sub></td><td align="right"><sub>40,401</sub></td><td align="right"><sub>42.40</sub></td><td align="right"><sub>20.48</sub></td>
    <td align="right"><sub>34.15</sub></td><td align="right"><sub>28.36</sub></td><td align="right"><sub>52.51</sub></td><td align="right"><sub>56,029</sub></td><td align="right"><sub>47.29</sub></td><td align="right"><sub>16.24</sub></td>
    <td align="right"><sub>54.01</sub></td><td align="right"><sub>44.41</sub></td><td align="right"><sub>73.36</sub></td><td align="right"><sub>48,384</sub></td><td align="right"><sub>52.17</sub></td><td align="right"><sub>28.41</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>28.95</sub></td><td align="right"><sub>32.41</sub></td><td align="right"><sub>−8.17</sub></td><td align="right"><sub>2,034</sub></td><td align="right"><sub><strong>21.57</strong></sub></td><td align="right"><sub>26.56</sub></td>
    <td align="right"><sub>53.83</sub></td><td align="right"><sub>59.50</sub></td><td align="right"><sub>71.58</sub></td><td align="right"><sub>2,456</sub></td><td align="right"><sub>67.82</sub></td><td align="right"><sub>51.10</sub></td>
    <td align="right"><sub>56.30</sub></td><td align="right"><sub>57.94</sub></td><td align="right"><sub><ins>82.55</ins></sub></td><td align="right"><sub>2,857</sub></td><td align="right"><sub>74.93</sub></td><td align="right"><sub>50.86</sub></td>
    <td align="right"><sub>83.78</sub></td><td align="right"><sub>78.80</sub></td><td align="right"><sub><ins>99.63</ins></sub></td><td align="right"><sub>671</sub></td><td align="right"><sub><ins>86.67</ins></sub></td><td align="right"><sub><ins>76.45</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>28.91</sub></td><td align="right"><sub>32.54</sub></td><td align="right"><sub>−8.20</sub></td><td align="right"><sub>2,075</sub></td><td align="right"><sub><ins>21.53</ins></sub></td><td align="right"><sub>26.55</sub></td>
    <td align="right"><sub>54.82</sub></td><td align="right"><sub>61.39</sub></td><td align="right"><sub><ins>71.61</ins></sub></td><td align="right"><sub>2,410</sub></td><td align="right"><sub>67.80</sub></td><td align="right"><sub>52.96</sub></td>
    <td align="right"><sub>59.09</sub></td><td align="right"><sub>62.24</sub></td><td align="right"><sub><strong>82.76</strong></sub></td><td align="right"><sub>2406.33</sub></td><td align="right"><sub><ins>75.02</ins></sub></td><td align="right"><sub>54.85</sub></td>
    <td align="right"><sub><strong>84.97</strong></sub></td><td align="right"><sub>80.37</sub></td><td align="right"><sub><strong>99.65</strong></sub></td><td align="right"><sub><ins>636</ins></sub></td><td align="right"><sub><strong>86.83</strong></sub></td><td align="right"><sub><strong>78.24</strong></sub></td>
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
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>DetA↑</sub></th><th align="right"><sub>AssA↑</sub></th><th align="right"><sub>LocA↑</sub></th><th align="right"><sub>Frag↓</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>DetA↑</sub></th><th align="right"><sub>AssA↑</sub></th><th align="right"><sub>LocA↑</sub></th><th align="right"><sub>Frag↓</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>DetA↑</sub></th><th align="right"><sub>AssA↑</sub></th><th align="right"><sub>LocA↑</sub></th><th align="right"><sub>Frag↓</sub></th>
  </tr>
</thead>
<tbody>
  <tr>
    <td align="left"><sub>3D&#8209;ZeF&nbsp;[5]&nbsp;(ZeF&#8209;E95)</sub></td>
    <td align="right"><sub>11.36</sub></td><td align="right"><sub>15.35</sub></td><td align="right"><sub>−25.24</sub></td><td align="right"><sub>99</sub></td><td align="right"><sub>16.71</sub></td><td align="right"><sub>7.92</sub></td><td align="right"><sub>70.15</sub></td><td align="right"><sub>642</sub></td>
    <td align="right"><sub><strong>28.87</strong></sub></td><td align="right"><sub><strong>37.44</strong></sub></td><td align="right"><sub>−1.5</sub></td><td align="right"><sub>30</sub></td><td align="right"><sub><ins>30.76</ins></sub></td><td align="right"><sub><strong>27.48</strong></sub></td><td align="right"><sub>70.04</sub></td><td align="right"><sub>375</sub></td>
    <td align="right"><sub><ins>71.35</ins></sub></td><td align="right"><sub><ins>79.46</ins></sub></td><td align="right"><sub><ins>78.67</ins></sub></td><td align="right"><sub>20</sub></td><td align="right"><sub><ins>78.97</ins></sub></td><td align="right"><sub><ins>65.49</ins></sub></td><td align="right"><sub>96.61</sub></td><td align="right"><sub>81</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>TrackFish3D&nbsp;[10]&nbsp;(public&nbsp;weights)</sub></td>
    <td align="right"><sub>8.81</sub></td><td align="right"><sub>9.40</sub></td><td align="right"><sub>−21.03</sub></td><td align="right"><sub>278</sub></td><td align="right"><sub>16.89</sub></td><td align="right"><sub>4.69</sub></td><td align="right"><sub>72.23</sub></td><td align="right"><sub>725</sub></td>
    <td align="right"><sub>11.23</sub></td><td align="right"><sub>9.20</sub></td><td align="right"><sub>−27.18</sub></td><td align="right"><sub>129</sub></td><td align="right"><sub>20.06</sub></td><td align="right"><sub>6.40</sub></td><td align="right"><sub>67.58</sub></td><td align="right"><sub>393</sub></td>
    <td align="right"><sub>38.75</sub></td><td align="right"><sub>39.84</sub></td><td align="right"><sub>55.73</sub></td><td align="right"><sub>131</sub></td><td align="right"><sub>59.77</sub></td><td align="right"><sub>25.58</sub></td><td align="right"><sub>98.56</sub></td><td align="right"><sub>163</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>OpenPTV&nbsp;[52]</sub></td>
    <td align="right"><sub>0.99</sub></td><td align="right"><sub>0.87</sub></td><td align="right"><sub><ins>1.24</ins></sub></td><td align="right"><sub>199</sub></td><td align="right"><sub>3.58</sub></td><td align="right"><sub>0.32</sub></td><td align="right"><sub><ins>73.32</ins></sub></td><td align="right"><sub>174</sub></td>
    <td align="right"><sub>2.42</sub></td><td align="right"><sub>1.64</sub></td><td align="right"><sub>−1.29</sub></td><td align="right"><sub>564</sub></td><td align="right"><sub>14.69</sub></td><td align="right"><sub>0.46</sub></td><td align="right"><sub>70.08</sub></td><td align="right"><sub>433</sub></td>
    <td align="right"><sub>7.14</sub></td><td align="right"><sub>4.05</sub></td><td align="right"><sub>40.44</sub></td><td align="right"><sub>879</sub></td><td align="right"><sub>48.20</sub></td><td align="right"><sub>1.11</sub></td><td align="right"><sub><strong>99.93</strong></sub></td><td align="right"><sub>474</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Braid&nbsp;[53]</sub></td>
    <td align="right"><sub>1.92</sub></td><td align="right"><sub>2.87</sub></td><td align="right"><sub>−15.79</sub></td><td align="right"><sub><ins>19</ins></sub></td><td align="right"><sub>1.87</sub></td><td align="right"><sub>2.01</sub></td><td align="right"><sub>68.56</sub></td><td align="right"><sub><ins>81</ins></sub></td>
    <td align="right"><sub>3.14</sub></td><td align="right"><sub>3.79</sub></td><td align="right"><sub>−18.65</sub></td><td align="right"><sub><ins>5</ins></sub></td><td align="right"><sub>3.08</sub></td><td align="right"><sub>3.40</sub></td><td align="right"><sub>66.96</sub></td><td align="right"><sub><strong>26</strong></sub></td>
    <td align="right"><sub>6.88</sub></td><td align="right"><sub>10.06</sub></td><td align="right"><sub>−14.07</sub></td><td align="right"><sub>28</sub></td><td align="right"><sub>8.67</sub></td><td align="right"><sub>5.78</sub></td><td align="right"><sub>74.68</sub></td><td align="right"><sub><ins>37</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Flydra&nbsp;[54]</sub></td>
    <td align="right"><sub>1.72</sub></td><td align="right"><sub>2.26</sub></td><td align="right"><sub>−19.10</sub></td><td align="right"><sub><strong>10</strong></sub></td><td align="right"><sub>1.46</sub></td><td align="right"><sub>2.12</sub></td><td align="right"><sub>67.40</sub></td><td align="right"><sub><strong>39</strong></sub></td>
    <td align="right"><sub>2.97</sub></td><td align="right"><sub>3.33</sub></td><td align="right"><sub>−43.33</sub></td><td align="right"><sub><strong>4</strong></sub></td><td align="right"><sub>2.73</sub></td><td align="right"><sub>3.61</sub></td><td align="right"><sub>66.97</sub></td><td align="right"><sub><ins>27</ins></sub></td>
    <td align="right"><sub>4.88</sub></td><td align="right"><sub>8.06</sub></td><td align="right"><sub>−45.90</sub></td><td align="right"><sub><ins>6</ins></sub></td><td align="right"><sub>4.52</sub></td><td align="right"><sub>5.33</sub></td><td align="right"><sub>75.62</sub></td><td align="right"><sub><strong>20</strong></sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MyPTV&#8209;X<sup>*</sup></sub></td>
    <td align="right"><sub>3.29</sub></td><td align="right"><sub>3.56</sub></td><td align="right"><sub>−0.62</sub></td><td align="right"><sub>455</sub></td><td align="right"><sub>10.82</sub></td><td align="right"><sub>1.08</sub></td><td align="right"><sub>72.87</sub></td><td align="right"><sub>572</sub></td>
    <td align="right"><sub>4.33</sub></td><td align="right"><sub>6.15</sub></td><td align="right"><sub><ins>2.94</ins></sub></td><td align="right"><sub>179</sub></td><td align="right"><sub>10.22</sub></td><td align="right"><sub>1.88</sub></td><td align="right"><sub><ins>72.99</ins></sub></td><td align="right"><sub>218</sub></td>
    <td align="right"><sub>37.05</sub></td><td align="right"><sub>28.92</sub></td><td align="right"><sub>76.59</sub></td><td align="right"><sub>167</sub></td><td align="right"><sub>77.73</sub></td><td align="right"><sub>17.84</sub></td><td align="right"><sub><ins>99.91</ins></sub></td><td align="right"><sub>160</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>RCDN&nbsp;(corrected)<sup>*</sup></sub></td>
    <td align="right"><sub>12.32</sub></td><td align="right"><sub>17.14</sub></td><td align="right"><sub>−34.61</sub></td><td align="right"><sub>191</sub></td><td align="right"><sub>19.49</sub></td><td align="right"><sub>8.03</sub></td><td align="right"><sub>70.62</sub></td><td align="right"><sub>1,376</sub></td>
    <td align="right"><sub><ins>24.16</ins></sub></td><td align="right"><sub>30.66</sub></td><td align="right"><sub>−14.62</sub></td><td align="right"><sub>102</sub></td><td align="right"><sub><strong>31.55</strong></sub></td><td align="right"><sub>19.56</sub></td><td align="right"><sub>69.59</sub></td><td align="right"><sub>758</sub></td>
    <td align="right"><sub>55.22</sub></td><td align="right"><sub>59.73</sub></td><td align="right"><sub>67.78</sub></td><td align="right"><sub>74</sub></td><td align="right"><sub>72.52</sub></td><td align="right"><sub>44.29</sub></td><td align="right"><sub>97.54</sub></td><td align="right"><sub>373</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>LabVisio&#8209;raw&nbsp;[55]</sub></td>
    <td align="right"><sub>4.27</sub></td><td align="right"><sub>5.59</sub></td><td align="right"><sub>−1.07</sub></td><td align="right"><sub>140</sub></td><td align="right"><sub>7.02</sub></td><td align="right"><sub>2.66</sub></td><td align="right"><sub>72.65</sub></td><td align="right"><sub>386</sub></td>
    <td align="right"><sub>5.32</sub></td><td align="right"><sub>6.19</sub></td><td align="right"><sub>−6.12</sub></td><td align="right"><sub>84</sub></td><td align="right"><sub>6.98</sub></td><td align="right"><sub>4.23</sub></td><td align="right"><sub>67.89</sub></td><td align="right"><sub>206</sub></td>
    <td align="right"><sub>25.31</sub></td><td align="right"><sub>30.94</sub></td><td align="right"><sub>32.77</sub></td><td align="right"><sub>121</sub></td><td align="right"><sub>34.44</sub></td><td align="right"><sub>20.35</sub></td><td align="right"><sub>97.23</sub></td><td align="right"><sub>197</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>proPTV<sup>*</sup></sub></td>
    <td align="right"><sub>3.61</sub></td><td align="right"><sub>5.11</sub></td><td align="right"><sub><strong>2.14</strong></sub></td><td align="right"><sub>96</sub></td><td align="right"><sub>7.18</sub></td><td align="right"><sub>1.92</sub></td><td align="right"><sub><strong>73.33</strong></sub></td><td align="right"><sub>159</sub></td>
    <td align="right"><sub>11.81</sub></td><td align="right"><sub>15.16</sub></td><td align="right"><sub><strong>4.92</strong></sub></td><td align="right"><sub>96</sub></td><td align="right"><sub>18.16</sub></td><td align="right"><sub>7.78</sub></td><td align="right"><sub>71.41</sub></td><td align="right"><sub>178</sub></td>
    <td align="right"><sub>36.42</sub></td><td align="right"><sub>28.41</sub></td><td align="right"><sub>72.90</sub></td><td align="right"><sub>202</sub></td><td align="right"><sub>73.68</sub></td><td align="right"><sub>18.77</sub></td><td align="right"><sub>97.61</sub></td><td align="right"><sub>188</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub><strong>16.97</strong></sub></td><td align="right"><sub><strong>21.48</strong></sub></td><td align="right"><sub>−8.96</sub></td><td align="right"><sub>100</sub></td><td align="right"><sub><ins>23.31</ins></sub></td><td align="right"><sub><strong>12.43</strong></sub></td><td align="right"><sub>70.73</sub></td><td align="right"><sub>1,169</sub></td>
    <td align="right"><sub>23.74</sub></td><td align="right"><sub>35.17</sub></td><td align="right"><sub>2.30</sub></td><td align="right"><sub>60</sub></td><td align="right"><sub>28.27</sub></td><td align="right"><sub>20.37</sub></td><td align="right"><sub><strong>74.79</strong></sub></td><td align="right"><sub>439.67</sub></td>
    <td align="right"><sub><strong>86.68</strong></sub></td><td align="right"><sub><strong>94.15</strong></sub></td><td align="right"><sub><strong>88.85</strong></sub></td><td align="right"><sub><strong>0</strong></sub></td><td align="right"><sub><strong>86.43</strong></sub></td><td align="right"><sub><strong>86.92</strong></sub></td><td align="right"><sub>95.36</sub></td><td align="right"><sub>104</sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub><ins>16.93</ins></sub></td><td align="right"><sub><ins>21.21</ins></sub></td><td align="right"><sub>−8.73</sub></td><td align="right"><sub>107</sub></td><td align="right"><sub><strong>23.38</strong></sub></td><td align="right"><sub><ins>12.33</ins></sub></td><td align="right"><sub>70.74</sub></td><td align="right"><sub>1,168</sub></td>
    <td align="right"><sub>23.86</sub></td><td align="right"><sub><ins>35.56</ins></sub></td><td align="right"><sub>2.27</sub></td><td align="right"><sub>59</sub></td><td align="right"><sub>28.31</sub></td><td align="right"><sub><ins>20.53</ins></sub></td><td align="right"><sub><strong>74.79</strong></sub></td><td align="right"><sub>442</sub></td>
    <td align="right"><sub><strong>86.68</strong></sub></td><td align="right"><sub><strong>94.15</strong></sub></td><td align="right"><sub><strong>88.85</strong></sub></td><td align="right"><sub><strong>0</strong></sub></td><td align="right"><sub><strong>86.43</strong></sub></td><td align="right"><sub><strong>86.92</strong></sub></td><td align="right"><sub>95.36</sub></td><td align="right"><sub>104</sub></td>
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
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
    <th align="right"><sub>HOTA↑</sub></th><th align="right"><sub>IDF1↑</sub></th><th align="right"><sub>MOTA↑</sub></th><th align="right"><sub>IDSW↓</sub></th><th align="right"><sub>Pair&#8209;F1↑</sub></th><th align="right"><sub>GIDF1↑</sub></th>
  </tr>
</thead>
<tbody>
  <tr><th colspan="19" align="left">(a) 2D tracking methods</th></tr>
  <tr>
    <td align="left"><sub>CrossMOT&nbsp;[36]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>62.23</ins></sub></td><td align="right"><sub><ins>69.40</ins></sub></td><td align="right"><sub><ins>79.02</ins></sub></td><td align="right"><sub>523,091</sub></td><td align="right"><sub>0.135</sub></td><td align="right"><sub>17.39</sub></td>
    <td align="right"><sub><ins>73.90</ins></sub></td><td align="right"><sub><ins>80.34</ins></sub></td><td align="right"><sub><ins>90.69</ins></sub></td><td align="right"><sub>345,913</sub></td><td align="right"><sub>0.195</sub></td><td align="right"><sub><ins>20.02</ins></sub></td>
  </tr>
  <tr>
    <td align="left"><sub>GMT&nbsp;[14]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>13.63</sub></td><td align="right"><sub>12.07</sub></td><td align="right"><sub>5.82</sub></td><td align="right"><sub><strong>228,605</strong></sub></td><td align="right"><sub><ins>2.06</ins></sub></td><td align="right"><sub>3.07</sub></td>
    <td align="right"><sub>14.64</sub></td><td align="right"><sub>12.69</sub></td><td align="right"><sub>5.65</sub></td><td align="right"><sub><strong>152,439</strong></sub></td><td align="right"><sub><ins>2.07</ins></sub></td><td align="right"><sub>3.18</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT&nbsp;[4]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>55.79</sub></td><td align="right"><sub>61.59</sub></td><td align="right"><sub>64.58</sub></td><td align="right"><sub><ins>390,395</ins></sub></td><td align="right"><sub>0.11</sub></td><td align="right"><sub><ins>17.51</ins></sub></td>
    <td align="right"><sub>73.73</sub></td><td align="right"><sub>80.25</sub></td><td align="right"><sub>90.67</sub></td><td align="right"><sub><ins>251,793</ins></sub></td><td align="right"><sub>0.15</sub></td><td align="right"><sub>19.88</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>MvMHAT++&nbsp;[13]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>UMPN&nbsp;[15]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>ReST&nbsp;[7]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>32.69</sub></td><td align="right"><sub>34.75</sub></td><td align="right"><sub>20.19</sub></td><td align="right"><sub>244,298</sub></td><td align="right"><sub>13.52</sub></td><td align="right"><sub>21.81</sub></td>
    <td align="right"><sub><strong>69.00</strong></sub></td><td align="right"><sub><strong>69.77</strong></sub></td><td align="right"><sub><strong>83.56</strong></sub></td><td align="right"><sub>1,029,575</sub></td><td align="right"><sub><strong>57.31</strong></sub></td><td align="right"><sub><strong>48.69</strong></sub></td>
    <td align="right"><sub><strong>85.80</strong></sub></td><td align="right"><sub><strong>82.19</strong></sub></td><td align="right"><sub><strong>96.55</strong></sub></td><td align="right"><sub>660,329</sub></td><td align="right"><sub><strong>67.75</strong></sub></td><td align="right"><sub><strong>62.22</strong></sub></td>
  </tr>
  <tr><th colspan="19" align="left">(b) 3D tracking methods</th></tr>
  <tr>
    <td align="left"><sub>3D&#8209;ZeF&nbsp;[5]&nbsp;(ZeF&#8209;E95)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>16.81</sub></td><td align="right"><sub>17.58</sub></td><td align="right"><sub>7.21</sub></td><td align="right"><sub><strong>10,242</strong></sub></td><td align="right"><sub>4.32</sub></td><td align="right"><sub>9.49</sub></td>
    <td align="right"><sub>71.57</sub></td><td align="right"><sub>72.19</sub></td><td align="right"><sub><ins>73.71</ins></sub></td><td align="right"><sub><ins>68,222</ins></sub></td><td align="right"><sub>22.80</sub></td><td align="right"><sub>37.19</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>TrackFish3D&nbsp;[10]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>2.56</sub></td><td align="right"><sub>2.40</sub></td><td align="right"><sub>1.57</sub></td><td align="right"><sub>234,815</sub></td><td align="right"><sub>0.39</sub></td><td align="right"><sub>1.20</sub></td>
    <td align="right"><sub>3.65</sub></td><td align="right"><sub>3.26</sub></td><td align="right"><sub>2.84</sub></td><td align="right"><sub>122,931</sub></td><td align="right"><sub>0.51</sub></td><td align="right"><sub>1.85</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>OpenPTV<sup>*</sup>&nbsp;[52]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>6.48</sub></td><td align="right"><sub>5.49</sub></td><td align="right"><sub>2.95</sub></td><td align="right"><sub><ins>49,124</ins></sub></td><td align="right"><sub>1.84</sub></td><td align="right"><sub>2.21</sub></td>
    <td align="right"><sub>8.63</sub></td><td align="right"><sub>7.53</sub></td><td align="right"><sub>3.47</sub></td><td align="right"><sub><strong>45,021</strong></sub></td><td align="right"><sub>2.17</sub></td><td align="right"><sub>3.00</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Braid&nbsp;[53]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>14.63</sub></td><td align="right"><sub>15.23</sub></td><td align="right"><sub>8.15</sub></td><td align="right"><sub>109,473</sub></td><td align="right"><sub>13.73</sub></td><td align="right"><sub>12.23</sub></td>
    <td align="right"><sub>19.34</sub></td><td align="right"><sub>20.02</sub></td><td align="right"><sub>12.56</sub></td><td align="right"><sub>108,330</sub></td><td align="right"><sub>19.99</sub></td><td align="right"><sub>18.30</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Flydra<sup>*</sup>&nbsp;[54]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>34.88</sub></td><td align="right"><sub>37.62</sub></td><td align="right"><sub>40.30</sub></td><td align="right"><sub>341,367</sub></td><td align="right"><sub><ins>37.56</ins></sub></td><td align="right"><sub>38.03</sub></td>
    <td align="right"><sub>41.24</sub></td><td align="right"><sub>42.02</sub></td><td align="right"><sub>45.82</sub></td><td align="right"><sub>333,984</sub></td><td align="right"><sub>41.25</sub></td><td align="right"><sub>41.06</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>LabVisio&#8209;raw&nbsp;[55]</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub>34.64</sub></td><td align="right"><sub>36.69</sub></td><td align="right"><sub>24.22</sub></td><td align="right"><sub>297,095</sub></td><td align="right"><sub>31.82</sub></td><td align="right"><sub>26.59</sub></td>
    <td align="right"><sub>38.58</sub></td><td align="right"><sub>38.53</sub></td><td align="right"><sub>26.81</sub></td><td align="right"><sub>337,285</sub></td><td align="right"><sub>35.39</sub></td><td align="right"><sub>28.66</sub></td>
  </tr>
  <tr>
    <td align="left"><sub>Ours&nbsp;(no&nbsp;co&#8209;evolution)</sub></td>
    <td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td><td align="right"><sub>—</sub></td>
    <td align="right"><sub><ins>76.10</ins></sub></td><td align="right"><sub><ins>83.57</ins></sub></td><td align="right"><sub><ins>81.08</ins></sub></td><td align="right"><sub>416,890</sub></td><td align="right"><sub><strong>86.58</strong></sub></td><td align="right"><sub><ins>79.18</ins></sub></td>
    <td align="right"><sub><strong>90.75</strong></sub></td><td align="right"><sub><strong>91.16</strong></sub></td><td align="right"><sub><strong>93.21</strong></sub></td><td align="right"><sub>168,470</sub></td><td align="right"><sub><strong>96.40</strong></sub></td><td align="right"><sub><strong>90.36</strong></sub></td>
  </tr>
  <tr>
    <td align="left"><sub><strong>Ours&nbsp;(full&nbsp;model)</strong></sub></td>
    <td align="right"><sub>31.11</sub></td><td align="right"><sub>35.22</sub></td><td align="right"><sub>17.42</sub></td><td align="right"><sub>285,316</sub></td><td align="right"><sub>21.39</sub></td><td align="right"><sub>25.07</sub></td>
    <td align="right"><sub><strong>76.11</strong></sub></td><td align="right"><sub><strong>83.58</strong></sub></td><td align="right"><sub><strong>81.10</strong></sub></td><td align="right"><sub>415,958</sub></td><td align="right"><sub><strong>86.58</strong></sub></td><td align="right"><sub><strong>79.22</strong></sub></td>
    <td align="right"><sub><ins>90.73</ins></sub></td><td align="right"><sub><ins>91.14</ins></sub></td><td align="right"><sub><strong>93.21</strong></sub></td><td align="right"><sub>169,306</sub></td><td align="right"><sub><ins>96.39</ins></sub></td><td align="right"><sub><ins>90.33</ins></sub></td>
  </tr>
</tbody>
</table>

Scores are percentages except IDSW, which counts identity switches. GIDF1 denotes global IDF1. Bold and underlined values indicate the best and second-best scores within each input and tracking section where multiple methods have results. A dash (—) marks an unreported score.
