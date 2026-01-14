import * as React from "react";
import Svg, { Rect } from "react-native-svg";

const UaeFlag = (props) => (
  <Svg width={20} height={16} viewBox="0 0 48 32" {...props}>
    {/* Red vertical bar */}
    <Rect x={0} y={0} width={12} height={32} fill="#FF0000" />

    {/* Green top stripe */}
    <Rect x={12} y={0} width={36} height={10.66} fill="#00732F" />

    {/* White middle stripe */}
    <Rect x={12} y={10.66} width={36} height={10.66} fill="#FFFFFF" />

    {/* Black bottom stripe */}
    <Rect x={12} y={21.33} width={36} height={10.66} fill="#000000" />
  </Svg>
);

export default UaeFlag;
