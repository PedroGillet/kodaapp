import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
// import { icon_crown } from "../icons/RequiredIcons";
// import ZIcon from "../icons/icons";
// import { PlusJakartaSans_500, PlusJakartaSans_600, PlusJakartaSans_700 } from "../../hooks/Texts";
import { StyleButtonPlan } from "./ZButtonPlan";
import ChartDonut from "../charts/ChartDonut";
import ZButton from "./ZButton";
// import ChartDonut from "../charts/ChartDonut.notworking";
import { useNavigation } from '@react-navigation/native';
import { useGlobalContext } from "../../context/GlobalContext";
import { formatBytes } from "../../hooks/files";

export default function ZButtonPlanUpgrade() {

  const {
    getSubscription,
    getLoggedUserDetails
  } = useGlobalContext();

  // getSubscription()

  const navigation = useNavigation();

  const {
    width: widthWindow
  } = Dimensions.get('window');

  const OpenSubscribtionsPage = () => {
    navigation.navigate("TabSettings", { screen: "SettingsSubscribtions" })
  }

  return <TouchableOpacity
    onPress={() => {
      OpenSubscribtionsPage()
    }}
    style={[
      StyleButtonPlan.container,
      {
        width: .5 * widthWindow - PixelScalable(TScreenContainer.paddingHorizontal) - PixelScalable(.5 * 16)
      }
    ]}>

    {
      // crown / chart holder 70 x 70
    }
    <View style={[
      StyleButtonPlan.crownChartContainer,
      {
        backgroundColor: 'transparent'
      }
    ]}>
      {/*<Image source={ icon_crown } style={[
        {
          width: PixelScalable(50),
          height: PixelScalable(45)
        }
      ]} />*/}
      <ChartDonut />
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
        ]}>Storage</Text>
        <Text style={[
          StyleButtonPlan.plan
        ]}>{formatBytes(getLoggedUserDetails().TotalBytesUsed, 0)} <Text style={[{ color: '#B9B9B9' }]}>/ {getSubscription().storage}GB</Text></Text>
      </View>
    </View>

    <ZButton color="dark-stars" title="Upgrade Now" onPress={() => {
      OpenSubscribtionsPage()
    }} />

  </TouchableOpacity>
}