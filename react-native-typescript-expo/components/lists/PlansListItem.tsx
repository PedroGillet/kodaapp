import { Animated, Dimensions, Pressable, StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";
import ZIcon from "../icons/icons";
import { EAITItle, EPlanTypeTitle, IPlan } from "../../interface/Subscribtion";
import { useNavigation } from '@react-navigation/native';
import SubscribtionPropertyBoxInline from "../../screens/TabSettings/SubscribtionPropertyBoxInline";
import { useEffect, useRef, useState } from "react";

export default function PlansListItem(
  {
    style,
    plan
  }
  :
  {
    style?: StyleProp<ViewStyle>,
    plan: IPlan
  }
){

  // don't delete the navigation :) we will need it
  const navigation = useNavigation();

  const [detailsAreOpened, set_detailsAreOpened] = useState<boolean>(false);
  const animatedDetailsHeight = useRef(new Animated.Value(0)).current;
  // value will go from 0 - 1
  const animatedRotationArrow = useRef(new Animated.Value(0)).current;
  
  useEffect(()=>{
    
    Animated.timing(animatedDetailsHeight, {
      toValue: detailsAreOpened ? PixelScalable(150) : 0, // Target width is 200
      duration: 300, // Animation duration is 1000 milliseconds (1 second)
      useNativeDriver: false, // `width` is a layout property, so useNativeDriver must be false
    }).start();

    Animated.timing(animatedRotationArrow, {
      toValue: detailsAreOpened ? 1 : 0, // Target width is 200
      duration: 300, // Animation duration is 1000 milliseconds (1 second)
      useNativeDriver: false, // `width` is a layout property, so useNativeDriver must be false
    }).start();

  }, [detailsAreOpened]);

  const {
    width: WidthWindow
  } = Dimensions.get('window');

  return <Pressable 
    onPress={()=>{
      /*
      Don't delete this commented code, it navigate to the package pages
      navigation.navigate("TabSettings", {
        screen: "SettingsSubscribtionView",
        params:{
          planShared: plan
        }
      })*/
      set_detailsAreOpened(!detailsAreOpened);
    }}
    style={[
    {
      padding: PixelScalable(14),
      paddingTop: plan.savePercent===true ? PixelScalable( 31 + 14 ) : PixelScalable( 14 ),
      backgroundColor: '#F5F5F5',
      borderColor: '#E6E6EC',
      marginBottom: PixelScalable(12),
      borderRadius: PixelScalable(18),
      position: 'relative',
      overflow: "hidden"
    },
    (style!==undefined ? style : {})
  ]}>
    
    {
      plan.savePercent===true?
      <View style={[
        {
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#181818',
          padding: PixelScalable(8),
          position: 'absolute',
          left: 0,
          top: 0,
          width: PixelScalable(WidthWindow - 2*TScreenContainer.paddingHorizontal),
        }
      ]}>
        <Text style={[
          {
            color:'#FFFFFF',
            fontFamily: PlusJakartaSans_500,
            fontSize: PixelScalable(14),
            lineHeight: PixelScalable(1.1*14)
          }
        ]}>Save 20%</Text>
      </View>
      :
      null
    }
    

    <View style={[
      {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: PixelScalable(12)
      }
    ]}>
      <Text style={[
        {
          color: '#32302C',
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(1.4*16),
          fontFamily: PlusJakartaSans_600
        }
      ]}>{EPlanTypeTitle(plan.type)}</Text>
      {
        plan.current === true?
        <View style={[
          {
            paddingBlock: PixelScalable(4),
            paddingInline: PixelScalable(12),
            backgroundColor: '#FBBC04',
            borderRadius: PixelScalable(.5*22)
          }
        ]}>
          <Text style={[
            {
              color: '#000000'
            }
          ]}>Current</Text>
        </View>
        :
        null
      }
    </View>


    <View style={[
      {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
      }
    ]}>
      <Text style={[
        {
          fontFamily: PlusJakartaSans_500,
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(1.1*14),
          color: '#181818'
        }
      ]}>
        ${plan.price}{' '}
        {
          plan.price !== plan.priceOriginal
          ?
          <Text style={[
            {
              // marginLeft: PixelScalable(6), // when text not working
              textDecorationLine: "line-through",
              color: "#6C6B6E"
            }
          ]}>${plan.priceOriginal}</Text>
          :
          null
        }
      </Text>

      <View style={[
        {
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center'
        }
      ]}>
        <Text style={[
          {
            color: '#181818',
            fontFamily: PlusJakartaSans_500,
            fontSize: PixelScalable(14),
            lineHeight: PixelScalable(1.1*14)
          }
        ]}>Features</Text>
        <Animated.View style={[
          {
            width: PixelScalable(18),
            height: PixelScalable(18),
            transformOrigin: 'center',
            // backgroundColor: 'red',
            marginLeft: PixelScalable(8),
            transform:[{
              rotate: animatedRotationArrow.interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '90deg']
              })
            }]
          }
        ]}>
            <ZIcon type="arrow-plan" width={PixelScalable(18)} height={PixelScalable(18)} color="#55534E" style={[
            {
              // marginLeft: PixelScalable(8)
            }
          ]} />
        </Animated.View>
      </View>




    </View>

    <Animated.View style={[
      {
        // minHeight: 30,
        // backgroundColor: 'red',
        width: '100%',
        overflow: 'hidden',
        height: animatedDetailsHeight
      }
    ]}>
      <View style={[
        {
          paddingTop: PixelScalable(13),

        }
      ]}>
        <SubscribtionPropertyBoxInline icon="coins" value={`$${plan.price}`} description={"Price"} />
        <SubscribtionPropertyBoxInline 
          icon="save" 
          value={`${plan.storage} GB`} 
          valueYellow={plan.shared===true?`Shared`:undefined}
          description="Storage"
          
          />
        <SubscribtionPropertyBoxInline icon="user" value={`${plan.countUsers}`} description="Users" />
        <SubscribtionPropertyBoxInline icon="pencil-ai" value={EAITItle(plan.ai)} description="AI" />
      </View>
    </Animated.View>

  </Pressable>
}