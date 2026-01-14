import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    fill="none"
    viewBox="0 0 19 19"
    {...props}
  >
    <Path
      fill="#ccc"
      d="M1.9 8.867a6.967 6.967 0 1 1 13.933 0 6.967 6.967 0 0 1-13.933 0ZM8.866 0a8.867 8.867 0 1 0 5.562 15.772l2.95 2.95a.95.95 0 1 0 1.343-1.344l-2.95-2.95A8.867 8.867 0 0 0 8.866 0Z"
    />
  </Svg>
)
export default SvgComponent


