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
    width={normalizeFontSize(18)}
    height={normalizeFontSize(17)}
    fill="none"
    viewBox="0 0 18 17"
    {...props}
  >
    <Path
      fill="#FF6969"
      d="M11.4 16.8a.6.6 0 0 0 0-1.2H3.6a2.4 2.4 0 0 1-2.4-2.4V3.6a2.4 2.4 0 0 1 2.4-2.4h7.8a.6.6 0 0 0 0-1.2H3.6A3.6 3.6 0 0 0 0 3.6v9.6a3.6 3.6 0 0 0 3.6 3.6h7.8Zm1.376-13.024a.6.6 0 0 1 .848 0l4.2 4.2a.6.6 0 0 1 0 .848l-4.2 4.2a.6.6 0 0 1-.848-.848L15.95 9H5.4a.6.6 0 0 1 0-1.2h10.551l-3.175-3.176a.6.6 0 0 1 0-.848Z"
    />
  </Svg>
)
export default SvgComponent
