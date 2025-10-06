import { Alert, Animated, Image, Text, TouchableOpacity, useAnimatedValue, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { PlusJakartaSans_500 } from "../../hooks/Texts";
import ZIcon from "../icons/icons";
import { useEffect, useRef, useState } from "react";

const logo_koda_whiteBG = require('./../../assets/images/logo-koda-white.jpg');

export default function BalloonNeedHelp(){

  const [isOpened, set_isOpened] = useState<boolean>(false);
  /*const scaleAnim = useRef(new Animated.Value(1)).current; // Initial scale value

  const startAnimation = () => {
    Animated.timing(scaleAnim, {
      toValue: 1.5, // Scale up to 1.5 times
      duration: 500, // Animation duration in milliseconds
      useNativeDriver: true, // Use native driver for better performance
    }).start(() => {
      // After scaling up, scale back down
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    });
  };*/
  const scaleAnimatedValue = useAnimatedValue(1);
  const scaleAnimatedValueSmallCircle = useAnimatedValue(1);
  const valueAnimateTheContainerOpacity = useAnimatedValue(1);
  const valueAnimateTheContainerTranslateY = useAnimatedValue(0);
  useEffect(()=>{
    Animated.timing(scaleAnimatedValueSmallCircle, {
          delay: 0,
          toValue: isOpened?1:0,
          duration: 300,
          useNativeDriver: true,
        }).start();
    Animated.timing(scaleAnimatedValue, {
          delay: 100,
          toValue: isOpened?1:0,
          duration: 300,
          useNativeDriver: true,
        }).start();
    Animated.timing(valueAnimateTheContainerOpacity, {
          delay: 0,
          toValue: isOpened?1:0,
          duration: 300,
          useNativeDriver: true,
        }).start();
    Animated.timing(valueAnimateTheContainerTranslateY, {
          delay: 0,
          toValue: isOpened?0:PixelScalable(10),
          duration: 300,
          useNativeDriver: true,
        }).start();
  }, [isOpened])

  return <Animated.View style={[
    {
      position: 'absolute',
      right: TScreenContainer.paddingHorizontal,
      bottom: '100%',
      paddingBottom: PixelScalable(15),
      // maxWidth: PixelScalable(268),
      pointerEvents: isOpened?'auto':'none',
      flex: 1
    },
    {
      transform: [{
        translateY: valueAnimateTheContainerTranslateY
      }],
      opacity: valueAnimateTheContainerOpacity
    }
  ]}>
    <TouchableOpacity 
      onPress={()=>{
        // Alert.alert('12');
        // startAnimation()

        // set_isOpened( !isOpened ); // debugging

      }}
      style={[
      {
        backgroundColor: '#171717',
        padding: PixelScalable(8),
        // paddingRight: PixelScalable(12),
        borderRadius: PixelScalable(28),
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        // width: PixelScalable(268),
        position: 'relative'
        // flex: 1,
        // maxWidth: '70%'
        // width: '100%'
      }
    ]}>


      <View style={[
        {
          width: PixelScalable(40),
          height: PixelScalable(40),
          backgroundColor: '#FFFFFF',
          borderRadius: PixelScalable(.5*40),
          marginRight: PixelScalable(12),
          overflow: "hidden",
          // position: 'absolute',
          // left: PixelScalable(8),
          // top: '50%',
          // transform: []
        }
      ]}>
        <Image source={logo_koda_whiteBG} style={
          {
            width: PixelScalable(40),
            height: PixelScalable(40)
          }
        } />
      </View>

      <View style={[
        {
          // flexWrap: 'wrap',
          // flex: 1,
          // paddingRight: PixelScalable(12),
          // backgroundColor: 'red',
          // width: '100%',
          // flex: 1,
          // width: PixelScalable(220),
          // paddingLeft: PixelScalable(40 + 12)
        }
      ]}>
        <Text style={[
          {
            color: '#FFFFFF',
            fontFamily: PlusJakartaSans_500,
            fontSize: PixelScalable(14),
            lineHeight: PixelScalable(14 * 22/14),
            maxWidth: PixelScalable(250)
            // flexWrap: 'wrap'
          }
        ]}>Need help finding something?</Text>
      </View>
    </TouchableOpacity>

    <Animated.View style={[
      {
        position: 'absolute',
        right: PixelScalable(21),
        top: PixelScalable( 0 - 14 - 3 ),
        width: PixelScalable(14),
        height: PixelScalable(14),
        backgroundColor: '#171717',
        borderRadius: PixelScalable(.5*14),
        transformOrigin: 'center'
      },
      {
        transform: [{scale: scaleAnimatedValue}]
      }
    ]} />
    <Animated.View style={{
      position: 'absolute',
      right: PixelScalable(17),
      top: PixelScalable( 0 - 7 - 19 ),
      width: PixelScalable(7),
      height: PixelScalable(7),
      backgroundColor: '#171717',
      borderRadius: PixelScalable(.5*7),
      transform: [{scale: scaleAnimatedValueSmallCircle}],
      transformOrigin: 'center'
    }} />

    <TouchableOpacity 
      onPress={()=>{
        set_isOpened(false)
      }}
      style={[
      {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(55, 53, 47, 0.09)',
        width: PixelScalable(24),
        height: PixelScalable(24),
        borderRadius: PixelScalable(12),
        position: 'absolute',
        right: PixelScalable(0 - 4),
        top: PixelScalable(0 - 4)
      }
    ]}>
      <ZIcon type="x-close" width={PixelScalable(12)} height={PixelScalable(12)} />
    </TouchableOpacity>

  </Animated.View>
}