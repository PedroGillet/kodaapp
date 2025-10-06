import { Animated, Image, View } from "react-native";
import { useGlobalContext } from "../../context/GlobalContext";
import { logo_koda_48x48 } from "../../components/icons/RequiredIcons";
import { PixelScalable } from "../../hooks/Template";
import { useEffect, useRef, useState } from "react";

export default function PreloadingScreen() {



  const {
    loading
  } = useGlobalContext();


  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const [preloadingScreenIsVisible, set_preloadingScreenIsVisible] = useState<boolean>(true);


  useEffect(() => {

    // console.log(">>>>>>>>>>>>>>>>>>>>> loading:", loading);

    if (loading === false) {
      Animated.parallel([
        // Animate the scale value to 1.2 over 500ms
        Animated.timing(scaleAnim, {
          toValue: 1.5,
          duration: 1000,
          useNativeDriver: true, // Use the native driver for better performance
        }),
        // Animate the opacity value to 0 over 500ms
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start();

      setTimeout(() => {
        set_preloadingScreenIsVisible(false);
      }, 1000);

      // console.log('animation should start');
    }
  }, [loading]);

  if (preloadingScreenIsVisible === false)
    return null;

  return <Animated.View style={[
    {
      position: 'absolute',
      left: 0,
      top: 0,
      zIndex: 10000,
      width: '100%',
      height: '100%',
      backgroundColor: "#181818",
      alignItems: 'center',
      justifyContent: 'center'
    },
    {
      transform: [{ scale: scaleAnim }],
      opacity: opacityAnim,
    }
  ]}>
    <View style={[
      {
        width: PixelScalable(54),
        height: PixelScalable(54),
        borderRadius: PixelScalable(.5 * 54),
        backgroundColor: "#FFFFFF",
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <Image source={logo_koda_48x48} style={[
        {
          width: PixelScalable(48),
          height: PixelScalable(48)
        }
      ]} />
    </View>
  </Animated.View>;

}