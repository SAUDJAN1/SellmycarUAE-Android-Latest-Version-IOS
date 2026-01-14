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
    width={normalizeFontSize(16)}
    height={normalizeFontSize(11)}
    fill="none"
    viewBox="0 0 16 11"
    {...props}
  >
    <Path
      fill="#575757"
      d="M2.937.167A2.437 2.437 0 0 0 .5 2.605V8.23a2.438 2.438 0 0 0 2.438 2.438h10.124A2.438 2.438 0 0 0 15.5 8.23V2.605A2.437 2.437 0 0 0 13.063.167H2.937Zm.773 3.915.54.54.54-.54a.562.562 0 1 1 .795.796l-.54.54.54.538a.562.562 0 1 1-.795.796l-.54-.54-.54.54a.563.563 0 0 1-.795-.795l.54-.54-.54-.54a.563.563 0 0 1 .795-.795Zm4.125 0 .54.54.54-.54a.562.562 0 1 1 .795.796l-.54.54.54.538a.562.562 0 1 1-.795.796l-.54-.54-.54.54a.562.562 0 1 1-.795-.795l.54-.54-.54-.54a.563.563 0 0 1 .795-.795Zm2.978 3.023c0-.31.251-.563.562-.563h1.313a.563.563 0 0 1 0 1.125h-1.313a.563.563 0 0 1-.563-.562Z"
    />
  </Svg>
)
export default SvgComponent
