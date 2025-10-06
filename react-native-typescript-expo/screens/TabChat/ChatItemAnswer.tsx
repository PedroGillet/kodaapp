import { useEffect, useState } from "react";
import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { ETypeAnswerParagraph, IAnswerItem, IAnswerListItemLeadText, IAnswerParagrap } from "../../interface/Chat";
import { PixelScalable } from "../../hooks/Template";
import { Image } from "react-native";
import ZIcon from "../../components/icons/icons";
import { PlusJakartaSans_500, PlusJakartaSans_700 } from "../../hooks/Texts";
import {
  Isplit_in_parts_the_texts, split_in_parts_the_texts, TextParseNumberedListItem,
  // TextSplitForcedFix,
  // TextSplitRobustly
} from "../../hooks/string";
import CopyAnswer from "./CopyAnswer";
{ }
const logo_koda_30x30 = require('./../../assets/images/logo-koda-30x30.png')



/*function AnswerItemText({ text, style }: { text: IAnswerParagrap, style?: StyleProp<ViewStyle> }) {

  const ___Content = () => {
    /// return null;
    console.log("text.text:", text.text);
    if (text.type === ETypeAnswerParagraph.Text) {
      return <Text style={[
        ChatAnswerStyles.answerText
      ]}>{
          split_in_parts_the_texts(text.text as string).map((PartOfTheText: Isplit_in_parts_the_texts, keyPartOfTheText: number) => {
            return <Text key={`part-of-the-text-${keyPartOfTheText}`} style={[
              (PartOfTheText.bold === true ? { fontFamily: PlusJakartaSans_700 } : {})
            ]}>{PartOfTheText.text}</Text>
          })
        }</Text>
    }
    else if (text.type === ETypeAnswerParagraph.List && text.textsForList !== undefined) {
      return <>
        {
          text.textsForList.map((textItemString: string, key: number) => {

            // console.log(`${textItemString.split(`"`)}`);

            const textParts: Isplit_in_parts_the_texts[] = split_in_parts_the_texts(textItemString);

            return <View key={`text-item-${key}`
            } style={
              [
                {
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  // backgroundColor: 'green'
                }
              ]} >
              <View style={[
                {
                  width: PixelScalable(20),
                  // backgroundColor: 'red'
                }
              ]}><Text style={[
                ChatAnswerStyles.answerText
              ]}>{key + 1}.</Text></View>
              <View style={[
                {
                  flex: 1,
                  // backgroundColor: 'blue'
                }
              ]}>
                <Text style={[
                  ChatAnswerStyles.answerText
                ]}>{
                    // textItemString
                    textParts.map((PartOfTheText: Isplit_in_parts_the_texts, keyPartOfTheText: number) => {
                      return <Text key={`part-of-the-text-${key}-${keyPartOfTheText}`} style={[
                        (PartOfTheText.bold === true ? { fontFamily: PlusJakartaSans_700 } : {})
                      ]}>{PartOfTheText.text}</Text>
                    })
                  }</Text>
              </View>
            </View >
          })
        }
      </>
    }
    else if (text.type === ETypeAnswerParagraph.ListLeadText && text.textsForListWithLeadTexts !== undefined) {
      return <>
        {
          text.textsForListWithLeadTexts.map((itemListLeadText: IAnswerListItemLeadText, key: number) => {
            return <View key={`text-item-${key}`} style={[
              {
                flexDirection: 'row',
                alignItems: 'flex-start',
                // backgroundColor: 'green'
              }
            ]}>
              <View style={[
                {
                  width: PixelScalable(20),
                  // backgroundColor: 'red'
                }
              ]}><Text style={[
                ChatAnswerStyles.answerText,
                {
                  fontFamily: PlusJakartaSans_700
                }
              ]}>{key + 1}.</Text></View>
              <View style={[
                {
                  flex: 1,
                  // backgroundColor: 'blue'
                }
              ]}>
                <Text style={[
                  ChatAnswerStyles.answerText
                ]}><Text style={{
                  fontFamily: PlusJakartaSans_700
                }}>{itemListLeadText.leadText}</Text>{' '}{itemListLeadText.text}</Text>
              </View>
            </View>
          })
        }
      </>
    }
    return null;
  }

  return <View style={[
    {},
    (style !== undefined ? style : {})
  ]}>
    {___Content()}
  </View>
}*/

/**
 * 
 * @returns 
 * ChatItemAnswer will have array of items inside where they will belong 
 * all of them to 1 answer
 * first item will have option for like / dislike and copy
 */
export default function ChatItemAnswer({ answerItems }: { answerItems: IAnswerItem[] }) {

  // const [answerItems, set_answerItems] = useState<IAnswerItem[]>([]);

  /*useEffect(()=>{
    // now let's add demo content :)
    set_answerItems([
      {
        setLikeDislikeCopy: true
      } as IAnswerItem,
      {
        setLikeDislikeCopy: false
      } as IAnswerItem
    ]);
  }, []);*/


  const GetTextsFromTheText = (text: string) => {

    const textsArray: Isplit_in_parts_the_texts[] = split_in_parts_the_texts(text);

    return <View style={{
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',

    }}><Text style={[
      ChatAnswerStyles.answerText,
    ]}>
        {
          textsArray.map((textObj: Isplit_in_parts_the_texts, key: number) => {
            if (textObj.bold) return <Text key={`part-text-${key}`} style={[

              {
                width: 'auto',
                // display: 'contents',
                // backgroundColor: 'red',
              },
              (
                textObj.bold === true ? { fontFamily: PlusJakartaSans_700 } : {}
              )
            ]}>{textObj.text}</Text>;
            return textObj.text;


          })
        }
      </Text>
    </View>

  }



  return <>
    {
      answerItems.map((answer: IAnswerItem, key: number) => {

        // const contentLines = TextSplitForcedFix(answer.text as string);
        // console.log("answer.text as string:", answer.text as string);
        const contentLines: string[] = (answer.text as string).split('[new-line]');
        // console.log("contentLines:", contentLines);

        return <View
          key={`answer-item-${key}`}
          style={[
            {
              backgroundColor: '#F5F5F5',
              borderWidth: 1,
              borderStyle: 'solid',
              borderColor: '#E6E6EC',
              padding: PixelScalable(12),
              borderRadius: PixelScalable(18),
              marginBottom: key < answerItems.length - 1 ? PixelScalable(24) : 0
            }
          ]}>

          {
            // answers tools
          }
          <View style={[
            {
              flexDirection: 'row',
              alignItems: 'flex-start',
              justifyContent: 'space-between'
            }
          ]}>
            <View style={[
              {
                width: PixelScalable(34),
                height: PixelScalable(34),
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#FFFFFF',
                borderColor: '#F1F0EF',
                borderWidth: 1,
                borderStyle: 'solid',
                borderRadius: PixelScalable(.5 * 34),
                marginRight: PixelScalable(8)
              }
            ]}>
              <Image source={logo_koda_30x30} style={[
                {
                  width: PixelScalable(30),
                  height: PixelScalable(30)
                }
              ]} />
            </View>

            <View style={[
              {
                flex: 1,
                // backgroundColor: 'red'
              }
            ]}>
              {
                answer.text !== undefined && answer.text !== '' ?
                  <View style={[

                    // ChatAnswerStyles.answerText

                  ]}>
                    {


                      contentLines.map((textLine: string, keLineString: number) => {
                        const isNumberList = TextParseNumberedListItem(textLine);
                        const keyForTheLine: string = `key-line-string-${keLineString}`;

                        if (textLine === "") {
                          // adding empty line
                          return <View key={keyForTheLine}>
                            <Text style={[
                              ChatAnswerStyles.answerText,
                              { width: '100%', height: PixelScalable(25) }
                            ]} />
                          </View>
                        }
                        if (isNumberList.isListItem === true) {
                          return <View key={keyForTheLine} style={{
                            paddingLeft: PixelScalable(30), width: '100%', display: 'flex'
                          }}>
                            <Text style={[
                              ChatAnswerStyles.answerText,
                              {
                                position: 'absolute',
                                left: 0, top: 0,
                                width: PixelScalable(25),
                                textAlign: 'right',
                                fontFamily: PlusJakartaSans_700
                              }
                            ]}>{isNumberList.number}.</Text>
                            {
                              GetTextsFromTheText(isNumberList.text)
                            }
                          </View>
                        }

                        return <View key={keyForTheLine}>
                          {
                            GetTextsFromTheText(textLine)
                          }
                        </View>
                      })
                    }
                  </View>
                  :
                  null
              }
              {
                /*
                this go in history :)
                answer.texts !== undefined ?
                  answer.texts.map((itemText: IAnswerParagrap, keyText: number) => {
                    return <AnswerItemText
                      text={itemText}
                      key={`item-text-${keyText}`}
                      style={[
                        {
                          marginBottom: answer.texts !== undefined && keyText < answer.texts.length - 1 ?
                            PixelScalable(24)
                            :
                            0
                        }
                      ]}
                    />
                    // return null;
                  })
                  :
                  null*/
              }
            </View>

            {
              answer.setLikeDislikeCopy === true ?
                /*<View style={[
                  {
                    marginLeft: PixelScalable(8)
                  }
                ]}>
                  <TouchableOpacity onPress={() => { }}>
                    <ZIcon type="copy" width={PixelScalable(20)} height={PixelScalable(20)} color="#A9A9A9" />
                  </TouchableOpacity>
                </View>*/
                < CopyAnswer answer={answer} />
                :
                null
            }

          </View>

          {
            // footer tools
          }
          {
            answer.setLikeDislikeCopy === true ?
              <View style={[
                {
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginTop: PixelScalable(16)
                }
              ]}>
                <TouchableOpacity
                  onPress={() => {
                    // dislike
                  }}
                  style={[
                    {
                      marginRight: PixelScalable(10)
                    }
                  ]}
                >
                  <ZIcon type="like" width={PixelScalable(20)} height={PixelScalable(20)} color="#A9A9A9" styleContainer={[
                    {
                      transformOrigin: 'center',
                      transform: [
                        {
                          rotate: '180deg'
                        }
                      ]
                    }
                  ]} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    // like
                  }}>
                  <ZIcon type="like" width={PixelScalable(20)} height={PixelScalable(20)} color="#A9A9A9" />
                </TouchableOpacity>
              </View>
              :
              null
          }


        </View>
      })
    }
  </>
}

export const ChatAnswerStyles = StyleSheet.create({
  answerText: {
    fontSize: PixelScalable(16),
    lineHeight: PixelScalable(24),
    fontFamily: PlusJakartaSans_500,
    color: '#323232'
  }
});