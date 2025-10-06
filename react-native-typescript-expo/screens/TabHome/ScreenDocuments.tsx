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
import { IFile } from "../../interface/Files";
import { useEffect, useState } from "react";

export default function ScreenDocuments() {


  console.log("Screen Documents Init times");

  const TheBanners: React.ReactElement[] = [
    <ZButtonAdd key={'banner-1'} icon="x2-stars" />,
    <View key={'banner-2'} style={[
      {
        marginBottom: PixelScalable(24)
      }
    ]}>
      <ZButton color="dark-stars" title="Get Premium" />
    </View>,
    <ZButtonAdd key={'banner-3'} icon="tornado" />,
    <ZButtonAdd key={'banner-4'} icon="fire" orientation="icon-content" />,
    <ZButtonAdd key={'banner-5'} icon="king" />,
    <ZButtonAdd key={'banner-6'}
      icon="king"
      orientation="icon-content-full-width"
      title="Get pro to manage documents easily."
      subtitle="Pay less get more, 88% off."
    />
  ];

  const [theBanerIndex] = useState<number>(Math.round(Math.random() * (TheBanners.length - 1)));
  const _banner = (): React.ReactElement => {
    return TheBanners[theBanerIndex];
  }

  const [filesForTheSlider, set_filesForTheSlider] = useState<IFile[]>([]);

  useEffect(() => {
    console.log("Rendering ScreenDocuments.tsx");
  }, []);
  useEffect(() => {
    console.log("filesForTheSlider is updated, ScreenDocuments.tsx updating too.");
  }, [filesForTheSlider])

  return <ScreenContainer
    header={
      <ScreenHeaderWelcomeMarkNotifications />
    }
    footer={
      <FooterDocuments />
    }
  >
    {/*<Text>This will be the documents tab</Text>*/}

    {/*<ZButtonAdd icon="x2-stars" />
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
      />*/}
    {
      _banner()
    }

    {/*<ZButton 
      color="dark" 
      specialType="robot-find-something"
      title="Need help finding something?" iconZ="icon-robot" />*/}

    <NewsActionsButtons />


    <ZSearch
      onSearchChanged={(s: string) => {
        // console.log('Serach from home page documents:', s);
      }}
      // doSearchDocuments when is true, search is searching files
      doSearchDocuments={true}
      onSearchDocuments={(files: IFile[]) => {
        console.log("files from search event after loading the files.length: ", files.length);
        set_filesForTheSlider(files)
      }}
    />

    <PastSearchesSlider />

    <TheFilesSlider
      filesFromOut={filesForTheSlider}
    />

    <CategoriesSlider />

    <UpcomingActions />



  </ScreenContainer>
}