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
      fill="#000"
      d="M9.42.5a1.08 1.08 0 0 1 1.08 1.08v7.84a1.08 1.08 0 0 1-1.08 1.08H1.58A1.08 1.08 0 0 1 .5 9.42V4.447L3.231.92A1.08 1.08 0 0 1 4.085.5H9.42Zm-.257 5h-.84a.526.526 0 1 0 0 1.053h.84a.526.526 0 0 0 0-1.053Zm-.354-4.244H4.54a1.08 1.08 0 0 0-.84.401l-2.256 2.79h8.445V2.336a1.08 1.08 0 0 0-1.08-1.08Z"
    />
  </Svg>
)
export default SvgComponent
