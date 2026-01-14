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
      d="M5.499.5a5 5 0 1 1 .002 10A5 5 0 0 1 5.5.5Zm.33 6.678a.543.543 0 1 1-.662 0V6.082H3.942v1.096a.543.543 0 1 1-.662 0V4.256a.543.543 0 1 1 .662 0V5.42h1.225V4.256a.543.543 0 1 1 .663 0V5.42h1.225V4.256a.543.543 0 1 1 .662 0v1.45a.36.36 0 0 1 0 .043.331.331 0 0 1-.331.331H5.83v1.098ZM8.515 2.48a4.268 4.268 0 1 0 .929 1.385 4.254 4.254 0 0 0-.925-1.385h-.004Z"
    />
  </Svg>
)
export default SvgComponent
