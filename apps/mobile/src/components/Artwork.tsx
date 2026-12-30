import Svg, { Ellipse, G, Path } from "react-native-svg";

// Original screen-printed pear study. Paths scale to the panel, no remote images.
export function Artwork({ size = 170 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" accessible={false}>
      <G transform="rotate(12 100 110)">
        <Path
          d="M98 57 C77 53 72 70 68 83 C60 97 37 111 38 141 C40 171 67 181 92 174 C108 183 134 173 142 156 C157 124 132 103 120 87 C110 73 116 60 98 57Z"
          fill="#b5bf50"
        />
        <Path
          d="M97 63 C94 49 94 41 101 33"
          fill="none"
          stroke="#d9b57a"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <Path
          d="M98 46 C78 49 61 42 55 26 C77 23 91 29 98 46Z"
          fill="#e3dda0"
        />
        <Path
          d="M101 54 C115 45 133 47 146 55 C132 67 115 62 101 54Z"
          fill="#8eaa76"
        />
        <Path
          d="M80 70 C76 91 59 105 54 121 M47 137 C47 148 51 156 58 162"
          fill="none"
          stroke="#d6db78"
          strokeWidth={3}
          strokeLinecap="round"
        />
        {Array.from({ length: 52 }, (_, i) => {
          const a = i * 2.39996;
          const r = Math.sqrt((i + 0.5) / 52);
          const x = 89 + 44 * r * Math.cos(a);
          const y = 140 + 26 * r * Math.sin(a);
          return (
            <Ellipse
              key={i}
              cx={x}
              cy={y}
              rx={i % 3 === 0 ? 1.3 : 0.65}
              ry={0.8}
              fill="#748844"
            />
          );
        })}
      </G>
      <G transform="translate(115 104) rotate(24 28 44)">
        <Path
          d="M25 2 C14 1 18 15 11 24 C-9 49 0 76 24 80 C50 84 66 65 59 47 C54 30 37 23 35 10 C33 4 29 2 25 2Z"
          fill="#a7ad54"
        />
        <Path
          d="M25 6 C19 7 21 18 14 28 C-3 50 3 72 25 76 C45 79 59 65 55 50 C50 34 35 25 31 12Z"
          fill="#f4e8bf"
        />
        <Path
          d="M26 10 C30 30 27 41 28 52"
          fill="none"
          stroke="#d1ba86"
          strokeWidth={1.5}
        />
        <Ellipse
          cx={26}
          cy={54}
          rx={3}
          ry={5}
          transform="rotate(15 26 54)"
          fill="#7e6443"
        />
      </G>
    </Svg>
  );
}
