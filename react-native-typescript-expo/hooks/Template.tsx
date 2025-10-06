export const PixelScalable = (pixels:number)=>{

  // 1 is the coeficient, if the client need scalable,
  // 1 should become the coeficient that will depend of the screen sizes

  return pixels*1;
}


export const TScreenContainer={
  paddingHorizontal: PixelScalable(20)
}