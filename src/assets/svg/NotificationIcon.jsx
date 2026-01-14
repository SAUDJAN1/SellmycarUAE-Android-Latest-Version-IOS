import * as React from "react"
import Svg, { Path } from "react-native-svg"
import {
  Dimensions
} from 'react-native';
// Utility function to calculate font size based on device width
const { width: deviceWidth,height: deviceHeight } = Dimensions.get('window');
const baseWidth = 375; // Base width for standard scaling (iPhone 6/7/8)
const baseHeight = 667; // Base height for standard scaling (iPhone 6/7/8)
const scaleWidth = deviceWidth / baseWidth;
const scaleHeight = deviceHeight / baseHeight;
const scale = Math.min(scaleWidth, scaleHeight); // Use the smaller scale for better proportionality

const normalizeFontSize = (size) => {
  if (deviceWidth >= 768) { // Consider 768 as a breakpoint for tablets
    return Math.round(size * scale * 1); // Decrease size slightly for larger screens
  } else {
    return Math.round(size * scale); // Normal scaling for phones
  }
};
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={normalizeFontSize(16)}
    height={normalizeFontSize(16)}
    fill="none"
    viewBox="0 0 16 16"
    {...props}
  >
    <Path
      fill="#212121"
      d="M7.989 0c1.287 0 2.489.334 3.509.914-.304.3-.539.66-.682 1.058A5.67 5.67 0 0 0 7.99 1.23c-2.955 0-5.34 2.194-5.34 4.922V9.77l-1.197 2.538h13.082L13.33 9.77V6.163l-.004-.185a4.624 4.624 0 0 0-.017-.265 3.401 3.401 0 0 0 1.332-.08c.01.104.016.208.02.313l.004.206v3.36l1.228 2.59c.062.13.093.27.093.41 0 .567-.498 1.026-1.112 1.026l-4.215.001C10.66 14.9 9.464 16 7.99 16c-1.422 0-2.585-1.024-2.666-2.316l-.005-.147H1.113c-.153 0-.303-.028-.443-.084-.564-.226-.822-.83-.578-1.349l1.221-2.59V6.152C1.313 2.744 4.297 0 7.99 0Zm1.335 13.537-2.67.002c0 .68.598 1.23 1.335 1.23.694 0 1.264-.487 1.329-1.111l.006-.12Zm2.26-11.03c.085-.432.317-.817.647-1.11a2.32 2.32 0 0 1 1.544-.574C15.004.823 16 1.742 16 2.874c0 .897-.624 1.66-1.495 1.938a2.393 2.393 0 0 1-1.366.028c-.919-.252-1.59-1.037-1.59-1.966 0-.125.013-.247.036-.366Z"
    />
  </Svg>
)
export default SvgComponent
