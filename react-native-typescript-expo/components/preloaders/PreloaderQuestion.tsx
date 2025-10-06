import { Animated, Easing, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import ZIcon from "../icons/icons";
import { useEffect, useRef } from "react";

export default function PreloaderQuestion(
  {
    doPreloading
  }
    :
    {
      doPreloading: boolean
    }
) {



  const spinValue = useRef(new Animated.Value(0)).current;
  /*spinValue.setValue(0);
  const loopRef = useRef(null);*/
  const spinRotation = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });


  useEffect(() => {

    const loop: Animated.CompositeAnimation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 3000, // 3 seconds per rotation
        easing: Easing.linear,
        useNativeDriver: true, // For better performance
      })
    );

    const listenerId = spinValue.addListener(({ value }) => {
      // Here I am checking if the spinner will stop working :)
      // The 'value' object contains the current animated value
      // Round it for display to avoid many decimal places
      // setCurrentValue(Math.round(value * 100) / 100);
      // console.log(`Value rotation: ${value}`);
    });

    console.log("PreloaderQuestion loop.start:", doPreloading);
    if (doPreloading === true) {

      loop.start();
    }
    else {

      loop.stop();
    }


    /*setTimeout(() => {
      console.log("PreloaderQuestion setTimeout loop.stop after 2000 milliseconds, test");
      loop.stop()
    }, 2000);*/

    return () => {
      console.log("PreloaderQuestion loop.stop");
      console.log("PreloaderQuestion element is umounted");
      loop.stop()
      // spinValue.removeListener(listenerId); works
      spinValue.removeAllListeners(); // this rocks :)
    }


  }, [
    doPreloading
  ]);

  return <TouchableOpacity
    onPress={() => {
    }}
    style={[
      {
        width: PixelScalable(36),
        height: PixelScalable(36),
        borderRadius: PixelScalable(.5 * 36),
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: '#E6E6EC',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: doPreloading === true ? 1 : 0
      }
    ]}>
    <Animated.View style={{ transform: [{ rotate: spinRotation }] }}>
      <ZIcon type="refresh" width={PixelScalable(18)} height={PixelScalable(18)} color="#32302C" />
    </Animated.View>
  </TouchableOpacity>;
}