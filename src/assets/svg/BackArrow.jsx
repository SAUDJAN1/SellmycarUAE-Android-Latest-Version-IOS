import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={10}
    height={10}
    fill="none"
    viewBox="0 0 10 20"
    {...props}
  >
    <Path
      fill="#A41D22"
      d="M9.749.275a1 1 0 0 1 0 1.325L2.069 10l7.68 8.4a1 1 0 0 1 0 1.325.806.806 0 0 1-1.212 0L.25 10.663a1 1 0 0 1 0-1.326L8.537.275a.806.806 0 0 1 1.212 0Z"
    />
  </Svg>
)
export default SvgComponent
