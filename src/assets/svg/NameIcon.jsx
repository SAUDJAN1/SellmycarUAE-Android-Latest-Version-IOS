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
    width={normalizeChartSize(16)}
    height={normalizeChartSize(16)}
    fill="none"
    viewBox="0 0 16 16"
    {...props}
  >
    <Path
      fill="#575757"
      d="M13.392 8.998c1.164 0 2.108.755 2.108 1.687v.689c0 .43-.168.85-.48 1.2C13.57 14.195 11.203 15 7.996 15s-5.573-.804-7.019-2.428A1.798 1.798 0 0 1 .5 11.375v-.69c0-.932.944-1.687 2.108-1.687h10.784ZM7.997 0c2.589 0 4.688 1.68 4.688 3.75 0 2.072-2.1 3.751-4.688 3.751-2.589 0-4.688-1.679-4.688-3.75C3.31 1.679 5.408 0 7.997 0Z"
    />
  </Svg>
)
export default SvgComponent
