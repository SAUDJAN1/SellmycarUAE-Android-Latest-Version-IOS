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
      d="M4.625 5.134a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM.5 7.21c0-.733.594-1.326 1.326-1.326H5.4A2.986 2.986 0 0 0 5 7.384c0 .896.393 1.7 1.016 2.25H5.2c-.89 0-1.65.56-1.945 1.347-1.124-.275-1.82-.888-2.23-1.57A3.86 3.86 0 0 1 .5 7.479v-.27Zm10.5.174c0-.547-.146-1.059-.401-1.5h3.575c.732 0 1.326.593 1.326 1.326v.27c0 .155 0 1.056-.526 1.93-.41.683-1.107 1.296-2.23 1.571a2.077 2.077 0 0 0-1.945-1.347h-.815A2.993 2.993 0 0 0 11 7.384Zm2.625-4.5a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-9.75 8.826c0-.733.594-1.326 1.326-1.326h5.598c.732 0 1.326.593 1.326 1.326v.27c0 .155 0 1.056-.526 1.93-.556.926-1.639 1.724-3.599 1.724-1.96 0-3.043-.798-3.6-1.723a3.86 3.86 0 0 1-.525-1.932v-.27ZM8 9.634a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
    />
  </Svg>
)
export default SvgComponent
