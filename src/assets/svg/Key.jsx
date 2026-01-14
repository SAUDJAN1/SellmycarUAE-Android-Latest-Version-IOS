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
      d="M4 3.775A3.277 3.277 0 0 1 7.275.5c1.799 0 3.275 1.41 3.275 3.225A3.277 3.277 0 0 1 7.275 7c-.265 0-.527-.038-.775-.102a.625.625 0 0 1-.625.602H5v.875C5 8.72 4.72 9 4.375 9H3.5v.625a.875.875 0 0 1-.875.875h-1.25A.875.875 0 0 1 .5 9.625V8.539c0-.364.145-.714.403-.972L4.02 4.449a.137.137 0 0 0 .034-.122A3.193 3.193 0 0 1 4 3.775Zm4.65-.8a.625.625 0 1 0-1.25 0 .625.625 0 0 0 1.25 0Z"
    />
  </Svg>
)
export default SvgComponent
