import * as React from "react";
import Svg, { Rect, Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SvgFilter = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={50}
    height={48}
    fill="none"
    {...props}
  >
    <Rect width={50} height={48} fill="#F0522F" rx={14} />
    <Path
      fill="#fff"
      d="M26.417 14.083h12.75v2.834h-12.75zm-15.584 2.834h9.917v2.833h2.833v-8.5H20.75v2.833h-9.917zm9.917 14.166h18.417v2.834H20.75zm14.167-8.5h4.25v2.834h-4.25zm-2.834 5.667v-8.483H29.25v2.816H10.833v2.834H29.25v2.833zm-14.166 8.5v-8.5h-2.834v2.833h-4.25v2.834h4.25v2.833z"
    />
  </Svg>
);
export default SvgFilter;
