import { StyleSheet } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";

export const StyleHeaders = StyleSheet.create({
  mainContainer:{
    
    backgroundColor: '#ffffff',  
    marginTop: PixelScalable(80),
    // marginBottom: PixelScalable(38), // this is to much
    marginBottom: PixelScalable(10), // this is better
    paddingHorizontal: TScreenContainer.paddingHorizontal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative'
  }
});