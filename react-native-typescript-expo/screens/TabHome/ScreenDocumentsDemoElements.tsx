import { Text, View } from "react-native";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ScreenHeaderWelcomeMarkNotifications from "../../components/screens/headers/ScreenHeaderWelcomeMarkNotifications";
import ZButtonAdd from "../../components/buttons/ZButtonAdd";
import ZButton from "../../components/buttons/ZButton";
import { PixelScalable } from "../../hooks/Template";
import ZInput from "../../components/inputs/ZInput";
import TheFilesSlider from "../../components/sliders/TheFilesSlider";
import FooterDocuments from "../../components/screens/footers/FooterDocuments";
import CategoriesSlider from "../../components/sliders/CategoriesSlider";
import UpcomingActions from "../../components/lists/UpcomingActions";
import ZSearch from "../../components/inputs/ZSearch";
import PastSearchesSlider from "../../components/sliders/PastSearchesSlider";
import NewsActionsButtons from "../../components/grids/NewsActionsButtons";

export default function ScreenDocumentsDemoElements() {
  return <ScreenContainer
    header={
      <ScreenHeaderWelcomeMarkNotifications />
    }
    footer={
      <FooterDocuments />
    }
  >
    {/*<Text>This will be the documents tab</Text>*/}

    <ZButtonAdd icon="x2-stars" />
    <View style={[
      {
        marginBottom: PixelScalable(24)
      }
    ]}>
      <ZButton color="dark-stars" title="Get Premium" />
    </View>
    <ZButtonAdd icon="tornado" />
    <ZButtonAdd icon="fire" orientation="icon-content" />
    <ZButtonAdd icon="king" />
    <ZButtonAdd
      icon="king"
      orientation="icon-content-full-width"
      title="Get pro to manage documents easily."
      subtitle="Pay less get more, 88% off."
    />

    <ZButton
      color="dark"
      specialType="robot-find-something"
      title="Need help finding something?" iconZ="icon-robot" />

    <NewsActionsButtons />



    <ZSearch />

    <PastSearchesSlider />

    <TheFilesSlider />

    <CategoriesSlider />

    <UpcomingActions />



  </ScreenContainer>
}