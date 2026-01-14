import * as React from "react"
import Svg, { Path } from "react-native-svg"
import {Dimensions} from 'react-native';
// Utility function to calculate font size based on device width
const {width: deviceWidth, height: deviceHeight} = Dimensions.get('window');
const baseWidth = 375; // Base width for standard scaling (iPhone 6/7/8)
const baseHeight = 667; // Base height for standard scaling (iPhone 6/7/8)
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight); // Use the smaller scale for better proportionality

const normalizeFontSize = size => {
  if (deviceWidth >= 768) {
    // Consider 768 as a breakpoint for tablets
    return Math.round(size * scale * 1); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};

// Utility function to calculate chart size based on device dimensions
const normalizeChartSize = size => {
  if(deviceWidth >= 768){
  return Math.round(size * scale * 1);
  }else{
    return Math.round(size * scale);
  }
};

const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={normalizeChartSize(21)}
    height={normalizeChartSize(21)}
    fill="none"
    viewBox="0 0 21 21"
    {...props}
  >
    <Path
      fill="#fff"
      d="M5.25 0a4.75 4.75 0 0 0 0 9.5h4a.75.75 0 0 0 .75-.75v-4A4.75 4.75 0 0 0 5.25 0ZM2 4.75a3.25 3.25 0 1 1 6.5 0V8H5.25A3.25 3.25 0 0 1 2 4.75ZM5.25 20a4.75 4.75 0 1 1 0-9.5h4a.75.75 0 0 1 .75.75v4A4.75 4.75 0 0 1 5.25 20ZM2 15.25a3.25 3.25 0 0 0 6.5 0V12H5.25A3.25 3.25 0 0 0 2 15.25Zm18.5-10.5a4.75 4.75 0 1 0-9.5 0v4c0 .414.335.75.75.75h4a4.75 4.75 0 0 0 4.75-4.75ZM15.75 1.5a3.25 3.25 0 0 1 0 6.5H12.5V4.75a3.25 3.25 0 0 1 3.25-3.25Zm0 18.5a4.75 4.75 0 1 0 0-9.5h-4a.75.75 0 0 0-.75.75v4A4.75 4.75 0 0 0 15.75 20ZM19 15.25a3.25 3.25 0 0 1-6.5 0V12h3.25A3.25 3.25 0 0 1 19 15.25Z"
    />
  </Svg>
)
export default SvgComponent
