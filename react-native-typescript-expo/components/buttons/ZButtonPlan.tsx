import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { icon_crown } from "../icons/RequiredIcons";
import ZIcon from "../icons/icons";
import { PlusJakartaSans_500, PlusJakartaSans_600, PlusJakartaSans_700 } from "../../hooks/Texts";
import { useGlobalContext } from "../../context/GlobalContext";
import { EPlanTypeTitle } from "../../interface/Subscribtion";

export default function ZButtonPlan() {

  const {
    subscription,
    getSubscription,
  } = useGlobalContext();

  console.log("subscription:", subscription);

  const {
    width: widthWindow
  } = Dimensions.get('window');

  return <TouchableOpacity style={[
    StyleButtonPlan.container,
    {
      width: .5 * widthWindow - PixelScalable(TScreenContainer.paddingHorizontal) - PixelScalable(.5 * 16)
    }
  ]}>

    {
      // crown / chart holder 70 x 70
    }
    <View style={[
      StyleButtonPlan.crownChartContainer
    ]}>
      <Image source={icon_crown} style={[
        {
          width: PixelScalable(50),
          height: PixelScalable(45)
        }
      ]} />
    </View>

    <View style={[
      StyleButtonPlan.containerPlan
    ]}>
      <View style={[
        {
          flex: 1,
        }
      ]}>
        <Text style={[
          StyleButtonPlan.planLabel
        ]}>Your plan</Text>
        <Text style={[
          StyleButtonPlan.plan
        ]}>{EPlanTypeTitle(getSubscription().type)}</Text>
      </View>
      <ZIcon type="arrow-plan" width={PixelScalable(24)} height={PixelScalable(24)} color="#55534E" style={[
        {
          marginLeft: PixelScalable(16)
        }
      ]} />
    </View>

    <Text style={[
      {
        color: '#6C6B6E',
        fontFamily: PlusJakartaSans_500,
        fontSize: PixelScalable(14),
        lineHeight: PixelScalable(1.4 * 14),
        // color: '#6C6B6E'
      }
    ]}>{
        getSubscription().description
      }</Text>

  </TouchableOpacity>
}

export const StyleButtonPlan = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#E6E6EC',
    padding: PixelScalable(16),
    borderRadius: PixelScalable(20),
  },
  crownChartContainer: {
    width: PixelScalable(70),
    height: PixelScalable(70),
    justifyContent: 'center',
    alignItems: "center",
    marginBottom: PixelScalable(16),
    borderRadius: PixelScalable(14),
    backgroundColor: 'rgba(224, 224, 224, 0.3)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#FFFFFF'
  },

  containerPlan: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: PixelScalable(4)
  },
  planLabel: {
    color: '#6C6B6E',
    fontFamily: PlusJakartaSans_500,
    fontSize: PixelScalable(14),
    lineHeight: PixelScalable(1.1 * 14),
    marginBottom: PixelScalable(4)
  },
  plan: {
    color: '#32302C',
    fontFamily: PlusJakartaSans_600,
    fontSize: PixelScalable(18),
    lineHeight: PixelScalable(1.4 * 18)
  }
});