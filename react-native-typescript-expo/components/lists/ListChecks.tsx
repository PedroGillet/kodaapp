import { Text, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_500 } from "../../hooks/Texts";
import ZIcon from "../icons/icons";



export interface IListCheckItem {
  title: string,
  valid?: boolean
}

export default function ListChecks(
  {
    list
  }
    :
    {
      list: IListCheckItem[]
    }
) {



  return <View style={{
    width: '100%'
  }}>
    {
      list.map((listItem: IListCheckItem, key: number) => {
        return <View key={`item-list-${key}`}>
          <View style={[
            {
              marginBottom: PixelScalable(12),
              flexDirection: 'row',
              // justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              // flex: 1,
              // flexGrow: 1,
              // flexWrap: 'wrap'
              // backgroundColor: 'red'
            }
          ]}>
            <View style={{
              width: PixelScalable(20),
              marginRight: PixelScalable(8),

            }}>
              <ZIcon
                type="check-circle-green"
                width={PixelScalable(20)}
                height={PixelScalable(20)}
                color={
                  listItem.valid === undefined || listItem.valid === true ? "#34A853" : "rgba(50, 48, 44, 0.3)"
                }
                style={[
                  {
                    marginRight: PixelScalable(8)
                  }
                ]} />
            </View>
            <View style={{
              flex: 1,
              // flexGrow: 1,
              // flexWrap: 'wrap',
              // backgroundColor: 'red',
              minHeight: 10
            }}>
              {
                /**/
                <Text style={[
                  {
                    fontSize: PixelScalable(16),
                    lineHeight: PixelScalable(24),
                    color: '#32302C',
                    fontFamily: PlusJakartaSans_500,
                    // width: '100%',
                  }
                ]}>{listItem.title}</Text>
              }
            </View>



          </View>
        </View>
      })
    }
  </View>
}