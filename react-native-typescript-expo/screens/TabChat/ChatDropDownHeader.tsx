import { useNavigation } from "@react-navigation/core";
import ZDropdown from "../../components/dropdowns/ZDropdown";



export default function ChatDropdownHeader() {


  const navigation = useNavigation();


  return <ZDropdown

    iconHamburg="burger"
    iconHamburgOpened="x-close"
    items={[
      {
        label: "Share",
        icon: "logout",
        onClick: () => { }
      },
      {
        label: "Rename",
        icon: "edit",
        onClick: () => { }
      },
      {
        label: "Archive",
        icon: "archive",
        onClick: () => {
          navigation.navigate("TabChat", {
            screen: "ChatArchive"
          })
        }
      },
      {
        label: "Delete",
        icon: "trash",
        onClick: () => { },
        color: '#D92D20'
      },
    ]} />
}