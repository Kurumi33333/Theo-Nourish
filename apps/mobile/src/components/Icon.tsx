import Svg, { Path, Circle } from "react-native-svg";
const paths = {
  today:
    "M12 3v2 M12 19v2 M3 12h2 M19 12h2 M5.6 5.6l1.5 1.5 M16.9 16.9l1.5 1.5 M5.6 18.4l1.5-1.5 M16.9 7.1l1.5-1.5",
  discover: "M4 18c0-9 5-14 16-14 0 10-5 15-13 14 M4 21l11-11",
  journal:
    "M5 4h13a1 1 0 011 1v15H6a2 2 0 01-2-2V6a2 2 0 012-2 M8 4v16 M11 9h5 M11 13h4",
  analysis: "M4 19h16 M7 15v-4 M12 15V5 M17 15V9",
  me: "M4 20c0-7 16-7 16 0",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  sprig:
    "M5 21C6 13 11 7 19 3 M8 15C2 14 2 9 3 8 8 8 10 11 8 15 M12 10c4 1 8-1 9-5-4-1-7 1-9 5",
};
export type IconName = keyof typeof paths;
export function Icon({
  name,
  color = "#3e4c38",
  size = 21,
}: {
  name: IconName;
  color?: string;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false}>
      <Path
        d={paths[name]}
        stroke={color}
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {name === "today" && (
        <Circle
          cx={12}
          cy={12}
          r={4.1}
          fill="none"
          stroke={color}
          strokeWidth={1.65}
        />
      )}
      {name === "me" && (
        <Circle
          cx={12}
          cy={8}
          r={3.3}
          fill="none"
          stroke={color}
          strokeWidth={1.65}
        />
      )}
    </Svg>
  );
}
