import * as React from "react"
import {
  Dimensions
} from 'react-native';
import Svg, { Path } from "react-native-svg"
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
    width={normalizeFontSize(22)}
    height={normalizeFontSize(22)}
    fill="none"
    viewBox="0 0 28 28"
    {...props}
  >
    <Path
      fill="brown"
      d="M14.087 7.875A6.087 6.087 0 0 0 7.962 14a6.087 6.087 0 0 0 6.125 6.125A6.087 6.087 0 0 0 20.212 14a6.087 6.087 0 0 0-6.125-6.125Zm0 10.5A4.333 4.333 0 0 1 9.712 14a4.333 4.333 0 0 1 4.375-4.375A4.333 4.333 0 0 1 18.462 14a4.333 4.333 0 0 1-4.375 4.375Z"
    />
    <Path
      fill="#575757"
      d="m26.95 11.113-2.45-.788-.525-1.313L25.2 6.737c.262-.524.175-1.224-.262-1.662l-2.1-2.1c-.438-.438-1.138-.525-1.663-.263L18.9 3.938l-1.313-.524L16.8.962C16.625.437 16.1 0 15.487 0h-2.975c-.612 0-1.137.438-1.225 1.05L10.5 3.5a3.866 3.866 0 0 0-1.4.525L6.825 2.8c-.525-.262-1.225-.175-1.663.263l-2.1 2.1C2.626 5.6 2.538 6.3 2.8 6.824l1.138 2.187c-.175.438-.35.963-.526 1.4l-2.45.788c-.524.175-.962.7-.962 1.313v2.975c0 .612.438 1.137 1.05 1.312l2.45.787.525 1.313L2.8 21.175c-.262.525-.175 1.225.263 1.662l2.1 2.1c.437.438 1.137.525 1.662.263L9.1 23.975l1.313.525.787 2.538c.175.524.7.962 1.313.962h2.975c.612 0 1.137-.438 1.312-.962l.787-2.538 1.313-.525 2.275 1.225c.525.262 1.225.175 1.662-.262l2.1-2.1c.438-.438.525-1.138.263-1.663L23.975 18.9l.525-1.313 2.538-.787c.524-.175.962-.7.962-1.313v-2.975c0-.612-.438-1.225-1.05-1.4Zm-.7 4.112-3.15.963-.088.437-.787 1.837-.263.438 1.576 2.888-1.75 1.75-2.888-1.576-.438.263a8.307 8.307 0 0 1-1.837.787l-.438.088-.962 3.15h-2.45l-.963-3.15-.437-.088-1.838-.787-.437-.263-2.887 1.576-1.75-1.75L6.037 18.9l-.262-.438a8.307 8.307 0 0 1-.788-1.837l-.087-.438-3.15-.962v-2.45l2.975-.875.175-.438c.175-.7.438-1.312.787-1.925L5.95 9.1 4.463 6.213l1.75-1.75 2.8 1.574.437-.262a7.427 7.427 0 0 1 1.925-.788l.438-.175.962-3.062h2.45l.963 3.063.437.175a8.307 8.307 0 0 1 1.837.787l.438.262 2.888-1.574 1.75 1.75L21.962 9.1l.263.438c.35.612.612 1.224.787 1.837l.088.438 3.15.962v2.45Z"
    />
  </Svg>
)
export default SvgComponent
