import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={11}
    height={11}
    fill="none"
    {...props}
  >
    <Path
      fill="#212121"
      d="M10.5 3.556v5.138c0 .998-.808 1.806-1.806 1.806H2.306A1.806 1.806 0 0 1 .5 8.694V3.556h10Zm-7.639 3.61a.694.694 0 1 0 0 1.39.694.694 0 0 0 0-1.39Zm2.639 0a.694.694 0 1 0 0 1.39.694.694 0 0 0 0-1.39Zm-2.639-2.5a.694.694 0 1 0 0 1.39.694.694 0 0 0 0-1.39Zm2.639 0a.694.694 0 1 0 0 1.39.694.694 0 0 0 0-1.39Zm2.639 0a.694.694 0 1 0 0 1.39.694.694 0 0 0 0-1.39ZM8.694.5c.998 0 1.806.808 1.806 1.806v.416H.5v-.416C.5 1.308 1.308.5 2.306.5h6.388Z"
    />
  </Svg>
)
export default SvgComponent
