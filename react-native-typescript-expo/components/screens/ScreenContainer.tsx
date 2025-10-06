import { FlatList, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View, ViewStyle } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { StyleProp } from "react-native";
import ChatItem from "../../screens/TabChat/ChatItem";
import { IFlatList } from "../../interface/FlatListInterface";
import { IChatItem } from "../../interface/Chat";

// not working good this
// the library is installed too 
// import { KeyboardProvider } from "react-native-keyboard-controller";

export default function ScreenContainer(
  {
    children,
    childrenJustifyContent,
    header,
    footer,
    backgroundColorForScrollView,
    style,
    scrollContainerType,
    FlatListItems,
    isCameraView
  }
    :
    {
      children?: React.ReactNode | React.ReactNode[],
      childrenJustifyContent?: 'flex-start' | 'center' | 'flex-end',
      header?: React.ReactNode,
      footer?: React.ReactNode,
      backgroundColorForScrollView?: string,
      style?: StyleProp<ViewStyle>,
      scrollContainerType?: 'scroll-view' | 'flat-list',
      FlatListItems?: IFlatList[],
      isCameraView?: boolean
    }
) {


  const StyleScreenContainer = StyleSheet.create({
    style: {
      flex: 1,
      backgroundColor: backgroundColorForScrollView !== undefined ? backgroundColorForScrollView : '#ffffff',
      paddingTop: PixelScalable(20),
      // paddingBottom: PixelScalable(80)
    },
    contentContainerStyle: {
      flexGrow: 1,
      justifyContent: childrenJustifyContent !== undefined ? childrenJustifyContent : 'flex-start',
      // alignItems: 'center',
      paddingHorizontal: TScreenContainer.paddingHorizontal,
      // paddingBottom: 20
      position: 'relative',
      /// backgroundColor: 'blue'
      paddingBottom: PixelScalable(30)
    }
  });

  return <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    // behavior="position"
    style={[
      {
        flex: 1,
        backgroundColor: '#ffffff',
        // backgroundColor: 'red',
        position: 'relative',
        // borderWidth: 5, borderColor: 'red', borderStyle: "solid",
      },
      (style !== undefined ? style : {})
    ]}>
    {header !== undefined ? header : null}

    {
      (() => {
        if (scrollContainerType === 'flat-list')
          return <FlatList
            data={FlatListItems !== undefined ? FlatListItems : []}
            keyExtractor={(item: IFlatList): string => {
              // console.log("FlatListItems item: ", item);
              // item.
              // return item.id.toString();
              // each item must have id 
              return item.id;
            }}
            /**
             * inverted={true} mean that the first element will be at the most bottom.... so actually in the array of the messages the latest should be first :)
             */
            inverted={true}
            renderItem={({ item }) => {
              const I_item_I: IFlatList = item as IFlatList;
              if (I_item_I.itemType === 'ChatItem') {
                const _chatItem_: IChatItem = I_item_I.ChatItem as IChatItem;
                return <ChatItem

                  data={_chatItem_}

                />
              }
              if (I_item_I.itemType === 'View') {
                return I_item_I.viewChildren
              }
              return null;
            }}
            style={[
              StyleScreenContainer.style
            ]} contentContainerStyle={[
              StyleScreenContainer.contentContainerStyle
            ]} />
        else return <ScrollView scrollEnabled={isCameraView !== true}
          style={[
            StyleScreenContainer.style,
            (isCameraView === true ? {
              paddingInline: 0,
              paddingBlock: 0,
              paddingBottom: 0,
              paddingTop: 0,
              marginTop: 0,
              // borderWidth: 5, borderColor: 'red', borderStyle: "solid",
            } : {})
          ]}
          contentContainerStyle={[
            StyleScreenContainer.contentContainerStyle,
            (
              isCameraView === true ?
                {
                  paddingInline: 0,
                  paddingBlock: 0,
                  paddingBottom: 0,
                  paddingTop: 0,
                  marginTop: 0
                }
                :
                {}
            )
          ]}>
          {children}
        </ScrollView>
      })()
    }


    {footer !== undefined ? footer : null}
  </KeyboardAvoidingView>
}
