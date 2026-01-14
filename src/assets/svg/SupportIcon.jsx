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
      d="M14 0c7.732 0 14 6.267 14 13.999 0 7.731-6.268 13.999-14 13.999-2.266 0-4.455-.54-6.422-1.557l-5.356 1.494A1.75 1.75 0 0 1 .066 25.78l1.494-5.352A13.942 13.942 0 0 1 0 14C0 6.267 6.268 0 14 0Zm0 2.1C7.428 2.1 2.1 7.427 2.1 13.999c0 2.057.522 4.036 1.502 5.792l.211.377-1.558 5.578 5.582-1.557.377.21A11.841 11.841 0 0 0 14 25.898c6.572 0 11.9-5.328 11.9-11.9C25.9 7.429 20.572 2.1 14 2.1Zm0 16.798a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8ZM14 6.65a3.85 3.85 0 0 1 3.85 3.85c0 1.415-.417 2.204-1.472 3.302l-.236.24c-.87.87-1.092 1.24-1.092 2.058a1.05 1.05 0 1 1-2.1 0c0-1.415.417-2.204 1.472-3.302l.236-.24c.87-.871 1.092-1.24 1.092-2.058a1.75 1.75 0 0 0-3.49-.179l-.01.18a1.05 1.05 0 0 1-2.1 0A3.85 3.85 0 0 1 14 6.65Z"
    />
  </Svg>
)
export default SvgComponent
