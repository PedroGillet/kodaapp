import { Dimensions, View } from "react-native";
import { IEdgeDocumentPoints } from "../../interface/Scanning";
import Svg, { Polygon } from "react-native-svg";
import { useEffect } from "react";

export default function ScreenScanTheDocumentWithCameraEdgePoints({
  points
}: {
  points: IEdgeDocumentPoints
}) {



  const {
    width,
    height
  } = Dimensions.get('window');


  const pointsScaled = (): IEdgeDocumentPoints => {

    return;

    // if(points===undefined)return;
    if (points === undefined) {
      // console.log("POints scalled will have wrong results, points is undefined");
    }
    const coef: number = width / (points === undefined ? 100 : points.imageWidth);
    // // console.log('coef:', coef);

    return {
      topLeftCorner: {
        x: coef * points.topLeftCorner.x, y: coef * points.topLeftCorner.y
      },
      topRightCorner: {
        x: coef * points.topRightCorner.x, y: coef * points.topRightCorner.y
      },
      bottomLeftCorner: {
        x: coef * points.bottomLeftCorner.x, y: coef * points.bottomLeftCorner.y
      },
      bottomRightCorner: {
        x: coef * points.bottomRightCorner.x, y: coef * points.bottomRightCorner.y
      },
    } as IEdgeDocumentPoints
  }

  // // console.log('dimensions sizes: ', width, height);

  const points_string = (): string => {
    // return `50,10 90,90 10,90`; // testing
    // return `500,100 900,900 100,900`; // testing
    // return `13,893 791,810 770,1167 0,1002`; // testing
    return "Corners working progress..";
    return `${pointsScaled().topLeftCorner.x},${pointsScaled().topLeftCorner.y} ${pointsScaled().topRightCorner.x},${pointsScaled().topRightCorner.y} ${pointsScaled().bottomRightCorner.x},${pointsScaled().bottomRightCorner.y} ${pointsScaled().bottomLeftCorner.x},${pointsScaled().bottomLeftCorner.y}`;
  }

  /*useEffect(() => {
    // console.log('points inside the SVG edges drawing:', points);
    // console.log("points_string():", points_string());

    }, [points]);*/

  return null;

  return <View style={[
    {
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,255,0,.3)'
    }
  ]}>

    <Svg
      width={width}
      height={height}
      // height={500}
      // viewBox="0 0 100 100" 
      style={[
        {
          borderStyle: 'solid',
          borderWidth: 5,
          borderColor: '#000000'
        }
      ]}>
      <Polygon
        points={points_string()}
        fill="rgba(255,0,0,.3)"
      />
    </Svg>

  </View>
}