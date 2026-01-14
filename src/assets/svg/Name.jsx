import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={15}
    fill="none"
    {...props}
  >
    <Path
      fill="#575757"
      d="M13.392 8.998c1.164 0 2.108.755 2.108 1.687v.689c0 .43-.168.85-.48 1.2C13.57 14.195 11.203 15 7.996 15s-5.573-.804-7.019-2.428A1.798 1.798 0 0 1 .5 11.375v-.69c0-.932.944-1.687 2.108-1.687h10.784ZM7.997 0c2.589 0 4.688 1.68 4.688 3.75 0 2.072-2.1 3.751-4.688 3.751-2.589 0-4.688-1.679-4.688-3.75C3.31 1.679 5.408 0 7.997 0Z"
    />
  </Svg>
)
export default SvgComponent
