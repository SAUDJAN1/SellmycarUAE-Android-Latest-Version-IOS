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
    width={normalizeFontSize(28)}
    height={normalizeFontSize(28)}
    fill="none"
    viewBox="0 0 28 28"
    {...props}
  >
    <Path
      fill="#575757"
      d="M14 0c7.732 0 14 6.268 14 14s-6.268 14-14 14c-2.266 0-4.455-.54-6.422-1.557l-5.356 1.494a1.75 1.75 0 0 1-2.156-2.156L1.56 20.43A13.943 13.943 0 0 1 0 14C0 6.268 6.268 0 14 0Zm0 2.1C7.428 2.1 2.1 7.428 2.1 14c0 2.057.522 4.037 1.502 5.793l.211.377-1.558 5.578 5.582-1.557.377.21A11.841 11.841 0 0 0 14 25.9c6.572 0 11.9-5.328 11.9-11.9S20.572 2.1 14 2.1ZM9.45 15.4h6.298a1.05 1.05 0 0 1 .142 2.09l-.142.01H9.45a1.05 1.05 0 0 1-.142-2.09l.142-.01Zm0-4.9h9.106a1.05 1.05 0 0 1 .143 2.09l-.143.01H9.45a1.05 1.05 0 0 1-.142-2.09l.142-.01Z"
    />
  </Svg>
)
export default SvgComponent
