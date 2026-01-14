import * as React from "react"
import Svg, { Path } from "react-native-svg"
import {
  Dimensions,
} from 'react-native';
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
    width={normalizeFontSize(8)}
    height={normalizeFontSize(16)}
    fill="none"
    viewBox="0 0 11 22"
    {...props}
  >
    <Path
      fill="#000"
      d="M.276 21.698a1.101 1.101 0 0 1 0-1.459L8.724 11 .276 1.76a1.1 1.1 0 0 1 0-1.458.887.887 0 0 1 1.334 0l9.114 9.969a1.1 1.1 0 0 1 0 1.458L1.61 21.698a.887.887 0 0 1-1.334 0Z"
    />
  </Svg>
)
export default SvgComponent
