import './SpaceAnnotation.css';

export default function SpaceAnnotation() {
  return (
    <span className="space-annotation" aria-hidden="true">
      <svg className="space-annotation__svg" viewBox="0 0 240 120" fill="none">
        <g className="space-annotation__float">
          <g className="space-annotation__oval-group">
            <path
              className="space-annotation__draw space-annotation__oval"
              pathLength="1"
              d="M 64 58 C 63 44 89 40 120 40 C 152 40 177 46 176 60 C 175 76 150 81 119 80 C 87 79 65 74 64 59"
            />
            <path
              className="space-annotation__draw space-annotation__oval space-annotation__oval--second"
              pathLength="1"
              d="M 65 61 C 67 47 91 42 121 42 C 149 42 174 48 174 61 C 173 74 149 79 118 78 C 89 77 67 73 66 62"
            />
          </g>
          <g className="space-annotation__arrow-group">
            <path
              className="space-annotation__draw space-annotation__arrow"
              pathLength="1"
              d="M 214 26 C 226 40 200 48 180 46"
            />
            <path
              className="space-annotation__draw space-annotation__barb"
              pathLength="1"
              d="M 180 46 L 191 40"
            />
            <path
              className="space-annotation__draw space-annotation__barb"
              pathLength="1"
              d="M 180 46 L 191 52"
            />
          </g>
        </g>
        <text className="space-annotation__note" x="4" y="30">
          Want to see more? Press this!
        </text>
      </svg>
    </span>
  );
}
