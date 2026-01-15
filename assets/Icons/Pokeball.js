import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

const Pokeball = ({ width = 24, height = 24, color = '#ED5564' }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 512 512">
      {/* Top half - red (uses color prop for theming) */}
      <Path
        d="M256 0C114.6 0 0 114.6 0 256h256V0z"
        fill={color}
      />
      {/* Bottom half - white */}
      <Path
        d="M256 256h256C512 114.6 397.4 0 256 0v256z"
        fill="#E6E9ED"
      />
      {/* Horizontal divider line */}
      <Rect x="0" y="248" width="512" height="16" fill="#434A54" />
      {/* Outer circle - white */}
      <Circle cx="256" cy="256" r="96" fill="#E6E9ED" />
      {/* Outer circle border */}
      <Circle cx="256" cy="256" r="96" fill="none" stroke="#434A54" strokeWidth="12" />
      {/* Inner circle - black */}
      <Circle cx="256" cy="256" r="48" fill="#434A54" />
    </Svg>
  );
};

export default Pokeball;
