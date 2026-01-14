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
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={normalizeFontSize(16)}
    height={normalizeFontSize(13)}
    fill="none"
    viewBox="0 0 16 13"
    {...props}
  >
    <Path
      fill="#575757"
      d="M15.5 4.356v6.107c0 1.3-1.017 2.362-2.3 2.434l-.137.003H2.937a2.438 2.438 0 0 1-2.433-2.299L.5 10.463V4.356L7.739 8.15a.563.563 0 0 0 .522 0L15.5 4.356ZM2.937.9h10.126c1.263 0 2.302.962 2.425 2.193L8 7.015.512 3.093A2.438 2.438 0 0 1 2.798.904L2.938.9Z"
    />
  </Svg>
)
export default SvgComponent
