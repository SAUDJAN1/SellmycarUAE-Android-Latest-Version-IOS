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
    width={normalizeChartSize(13)}
    height={normalizeChartSize(15)}
    fill="none"
    viewBox="0 0 13 15"
    {...props}
  >
    <Path
      fill="#575757"
      d="M3.421 2.786V1.567C3.421.702 4.111 0 4.961 0h2.394c.85 0 1.54.702 1.54 1.567v1.219h1.197c1.228 0 2.224 1.013 2.224 2.263v1.045c0 .437-.227.821-.567 1.036a2.373 2.373 0 0 0-1.828-.862 2.38 2.38 0 0 0-1.965 1.045h-.43v-.349a.69.69 0 0 0-.684-.696H5.474a.69.69 0 0 0-.685.696v.348H1.197A1.208 1.208 0 0 1 0 6.095V5.049C0 3.8.996 2.786 2.224 2.786H3.42Zm3.934-1.741H4.961a.518.518 0 0 0-.514.522v1.219h3.421V1.567a.518.518 0 0 0-.513-.522Zm.196 7.312h-.025a.69.69 0 0 1-.684.697H5.474a.69.69 0 0 1-.685-.697H1.197c-.44 0-.851-.13-1.197-.356v2.271c0 1.25.996 2.264 2.224 2.264h3.935l-.001-.087v-.072c0-1.067.85-1.93 1.897-1.93h.19a2.452 2.452 0 0 1-.694-2.09Zm4.08.348c0 .962-.765 1.741-1.71 1.741s-1.71-.78-1.71-1.74c0-.962.765-1.742 1.71-1.742s1.71.78 1.71 1.741ZM13 12.45c0 1.084-.88 2.176-3.079 2.176-2.2 0-3.079-1.088-3.079-2.176v-.072c0-.682.543-1.234 1.213-1.234h3.732c.67 0 1.213.552 1.213 1.234v.072Z"
    />
  </Svg>
)
export default SvgComponent
