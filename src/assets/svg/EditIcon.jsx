import * as React from "react"
import Svg, { Circle, Path } from "react-native-svg"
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
    width={normalizeChartSize(30)}
    height={normalizeChartSize(30)}
    fill="none"
    viewBox="0 0 14 14"
    {...props}
  >
    <Circle cx={7} cy={7} r={7} fill="#83B3FB" />
    <Path
      fill="#fff"
      d="M9.633 4.367a1.253 1.253 0 0 0-1.771 0L3.679 8.55a1.087 1.087 0 0 0-.288.516l-.384 1.61a.262.262 0 0 0 .316.317l1.61-.384c.196-.046.375-.146.518-.288l3.499-3.5a.612.612 0 0 1-.002.865l-.624.624a.262.262 0 1 0 .371.37l.624-.623a1.137 1.137 0 0 0 .002-1.607l.312-.312c.49-.49.49-1.282 0-1.771Zm-1.4.371a.727.727 0 0 1 1.029 1.029L5.079 9.949a.562.562 0 0 1-.267.15l-1.195.284.284-1.195a.562.562 0 0 1 .15-.267l4.182-4.183Z"
    />
  </Svg>
)
export default SvgComponent
