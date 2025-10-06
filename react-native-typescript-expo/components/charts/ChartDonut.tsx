import { StyleProp, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import Svg, { Path } from "react-native-svg";

export default function ChartDonut(){

  const size: number = 70;
  const donutTick: number = 10;


  // here https://codepen.io/pawanjaju/pen/OJBXaKQ 
  // good example how to make the chart donut

  return <View style={[
    {
      width: PixelScalable(size),
      height: PixelScalable(size),
      backgroundColor: '#F6F6F6',
      borderRadius: PixelScalable(.5*size),
      position: "relative",
    }
  ]}>
    <View style={[
      {
        width: PixelScalable(size-2*donutTick),
        height: PixelScalable(size-2*donutTick),
        borderRadius: PixelScalable(.5*(size-donutTick)),
        backgroundColor: "#FFFFFF",
        position: 'absolute',
        left: '50%',
        top: '50%',
        transformOrigin: 'center',
        transform: [
            {
              translateX: '-50%',
            },
            {
              translateY: "-50%"
            }
          ]
      }
    ]} />

    <CircularArc 
      angle={.2*360}
      color={"#181818"}
      size={PixelScalable(size)}
      strokeWidth={donutTick}
      styleContainer={{
        transform:[
          {
            // rotate: `-${180}deg`
            rotate: '0deg'
          }
        ]
      }}
       />

  </View>
}


/**
 * Converts polar coordinates (angle, radius) to Cartesian coordinates (x, y).
 * This is a helper function to calculate the start and end points of the arc on the circle's circumference.
 * @param {number} centerX - The x-coordinate of the circle's center.
 * @param {number} centerY - The y-coordinate of the circle's center.
 * @param {number} radius - The radius of the circle.
 * @param {number} angleInDegrees - The angle in degrees.
 * @returns {{x: number, y: number}} The Cartesian coordinates.
 */
const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
  // Convert degrees to radians for trigonometric functions
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
};

/**
 * Generates the SVG path data ('d' attribute) for a circular arc.
 * It draws an arc from the top of the circle (0 degrees) clockwise to the specified angle.
 * @param {number} x - The x-coordinate of the center of the circle.
 * @param {number} y - The y-coordinate of the center of the circle.
 * @param {number} radius - The radius of the circle.
 * @param {number} angle - The end angle of the arc in degrees (should be negative for clockwise).
 * @returns {string} The SVG path data string.
 */
const generateCircularArcPath = (x:number, y:number, radius:number, angle:number) => {
  // Ensure the angle doesn't exceed a full circle to avoid rendering issues.
  if (Math.abs(angle) >= 360) {
      angle = 359.99;
  }
  
  if (angle === 0) {
    return ''; // No arc to draw
  }
  
  // The start point is always at the top of the circle (0 degrees).
  const start = polarToCartesian(x, y, radius, 0);
  // The end point is calculated based on the provided negative angle.
  const end = polarToCartesian(x, y, radius, angle);

  // An arc can be drawn in two ways: a shorter path or a longer path.
  // `largeArcFlag` is 1 if the arc is > 180 degrees, otherwise 0.
  const largeArcFlag = Math.abs(angle) > 180 ? '1' : '0';

  // The `sweep-flag` determines the direction of the arc.
  // 1 is for clockwise (positive angle direction), 0 for counter-clockwise.
  const sweepFlag = '1';

  // Construct the SVG path data string.
  const d = [
    'M', start.x, start.y, // 1. Move to the starting point of the arc
    'A', radius, radius, 0, largeArcFlag, sweepFlag, end.x, end.y, // 2. Draw the arc
  ].join(' ');

  return d;
};


/**
 * A React component to display a circular arc.
 * @param {object} props
 * @param {number} props.size - The width and height of the SVG canvas.
 * @param {number} props.strokeWidth - The width of the arc line.
 * @param {string} props.color - The color of the arc.
 * @param {number} props.angle - The end angle of the arc (e.g., -90 for a quarter circle).
 */
const CircularArc = (
  { size, strokeWidth, color, angle, styleContainer }
  :
  { size:number, strokeWidth:number, color:string, angle:number, styleContainer: StyleProp<ViewStyle> }
) => {
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;

  // Generate the path data for the arc
  const arcPath = generateCircularArcPath(cx, cy, radius, angle);

  return (
    <View style={[
      {
        width: size,
        height: size,
        
      },
      (styleContainer!==undefined?styleContainer:{})
    ]}>
      <Svg 
        style={[
          {
            transform: [{rotate: `-${angle}deg`}]
          }
        ]}
        width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Path
          d={arcPath}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round" // Makes the ends of the line rounded
        />
      </Svg>
    </View>
  );
};