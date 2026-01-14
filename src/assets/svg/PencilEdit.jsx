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
    width={normalizeChartSize(14)}
    height={normalizeChartSize(14)}
    fill="none"
    viewBox="0 0 14 14"
    {...props}
  >
    <Path
      fill="#575757"
      d="M1.667 8.402A1.75 1.75 0 0 0 0 10.15v2.1C0 13.216.784 14 1.75 14h10.5A1.75 1.75 0 0 0 14 12.25v-2.1a1.75 1.75 0 0 0-1.75-1.75H8.082l-.921.92a2.266 2.266 0 0 1-.142.13h5.231a.7.7 0 0 1 .7.7v2.1a.7.7 0 0 1-.7.7H1.75a.7.7 0 0 1-.7-.7v-2.1a.7.7 0 0 1 .353-.608 1.4 1.4 0 0 1 .064-.521l.2-.619ZM11.653.661c.88.88.88 2.306 0 3.186L6.665 8.824c-.184.184-.41.32-.66.394l-3.005.902a.7.7 0 0 1-.867-.885l.953-2.96c.076-.238.209-.454.386-.631L8.466.659a2.254 2.254 0 0 1 3.188.002Zm-2.445.741L4.215 6.387a.525.525 0 0 0-.129.21l-.749 2.326 2.368-.71a.525.525 0 0 0 .22-.132l4.985-4.977a1.203 1.203 0 1 0-1.702-1.702Z"
    />
  </Svg>
)
export default SvgComponent
