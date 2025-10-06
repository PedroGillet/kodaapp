import { Image, View } from "react-native";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";

// import { Image } from "react-native-elements";

import { PixelScalable } from "../../hooks/Template";
import ListChecks from "../../components/lists/ListChecks";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ZButton from "../../components/buttons/ZButton";
import { useNavigation } from "@react-navigation/native";

const scan_document_illustration = require('./../../assets/images/scan-illustration-with-shadow.png');

export default function ScreenScanDocumentWelcome() {

  // return <Image

  const navigation = useNavigation();

  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Scan your Doc" />}
    footer={<FooterSubmitButtons>
      <ZButton color="dark" title="Scan" iconZ="scan-light" onPress={() => {
        navigation.navigate('ScanDocumentScanDoWithCamera');
      }} />
    </FooterSubmitButtons>}
  >


    <View style={{ alignItems: 'center', justifyContent: 'center', marginBottom: PixelScalable(20) }}>
      <Image source={scan_document_illustration} style={[
        {
          width: PixelScalable(206),
          height: PixelScalable(167)
        }
      ]} />
    </View>

    <ListChecks list={[
      { title: "Choose Scan with Camera" },
      { title: "Frame the document within the guide and hold your phone steady." },
      { title: "Koda will auto-detect edges. Tap the shutter or wait for auto-capture." },
    ]} />

  </ScreenContainer>
}