/*"cornerPoints": {"bottomLeftCorner": {"x": 207, "y": 968}, "bottomRightCorner": {"x": 619, "y": 990}, "topLeftCorner": {"x": 3, "y": 922}, "topRightCorner": {"x": 565, "y": 919}},*/
export interface IEdgeDocumentPoints {

  /**
   * Those sizes are the size of the image parsed to the express server
   */
  imageWidth: number,
  imageHeight: number,


  topLeftCorner: {
    x: number,
    y: number,
  },
  topRightCorner: {
    x: number,
    y: number,
  },
  bottomLeftCorner: {
    x: number,
    y: number,
  },
  bottomRightCorner: {
    x: number,
    y: number,
  },
}