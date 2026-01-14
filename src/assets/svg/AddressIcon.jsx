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
    height={normalizeChartSize(16)}
    fill="none"
    viewBox="0 0 14 16"
    {...props}
  >
    <Path
      fill="#575757"
      d="m11.596 11.363-.886.877c-.653.64-1.5 1.465-2.542 2.472a1.68 1.68 0 0 1-2.336 0l-2.606-2.535c-.327-.322-.601-.593-.822-.814a6.5 6.5 0 1 1 9.192 0Zm-2.73-4.39a1.866 1.866 0 1 0-3.732 0 1.866 1.866 0 0 0 3.732 0Z"
    />
  </Svg>
)
export default SvgComponent
