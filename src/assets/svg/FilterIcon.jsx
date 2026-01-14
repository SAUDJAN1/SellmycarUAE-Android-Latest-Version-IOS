import * as React from "react"
import Svg, { Path } from "react-native-svg"
const SvgComponent = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={9}
    fill="none"
    {...props}
  >
    <Path
      fill="#A41D22"
      d="M7.09 7.96c.302 0 .546.235.546.524a.535.535 0 0 1-.545.523H4.909a.535.535 0 0 1-.545-.523c0-.29.244-.523.545-.523h2.182Zm2.183-3.487c.301 0 .545.234.545.523a.535.535 0 0 1-.545.523H2.727a.535.535 0 0 1-.545-.523c0-.29.244-.523.545-.523h6.546ZM11.454.984c.302 0 .546.235.546.524a.535.535 0 0 1-.546.523H.545A.535.535 0 0 1 0 1.508c0-.29.244-.524.545-.524h10.91Z"
    />
  </Svg>
)
export default SvgComponent
