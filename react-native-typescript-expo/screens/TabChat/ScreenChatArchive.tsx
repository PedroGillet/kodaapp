import { PixelRatio, TouchableOpacity, View } from "react-native";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ZIcon from "../../components/icons/icons";
import { PixelScalable } from "../../hooks/Template";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ZButton from "../../components/buttons/ZButton";
import ZSearch from "../../components/inputs/ZSearch";
import ChatArchiveGroup from "./ChatArchiveGroup";

export default function ScreenChatArchive(){
  return <ScreenContainer
    header={
      <ScreenHeaderTitleBack 
        title="Chats"
        rightElementSize52x52={
          <TouchableOpacity onPress={()=>{}}
            style={[
              {
                width: PixelScalable(52),
                height: PixelScalable(52),
                backgroundColor: "#171717",
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: PixelScalable(.5*52)
              }
            ]}
          >
            <ZIcon type="edit-2" width={PixelScalable(20)} height={PixelScalable(20)} color="#FFFFFF" />
          </TouchableOpacity>
        }
      />
    }

    footer={
      <FooterSubmitButtons 
        children={<>
          <ZButton 
            color="outline-google-login" 
            title="Delete All" 
            iconZ="trash"
            colorText="#D92D20"
            />
        </>}
      />
    }
  >

    <ZSearch />

    {
      [1,2,3,4,5].map((obj, keyArchive: number)=>{
        return <ChatArchiveGroup 
          key={`chat-archive-group-${keyArchive}`}
        />
      })
    }

  </ScreenContainer>
}