import { Text, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_600, PlusJakartaSans_700 } from "../../hooks/Texts";
import ZIcon, { ZIconType } from "../icons/icons";

export interface IUpcommingAction{
  icon: ZIconType,
  label: string,
  route: string
}

export default function UpcomingActions(){

  const actions:IUpcommingAction[] = [
    {icon: 'time-square', label: 'Your ID expires in 3 weeks', route: ''},
    {icon: 'logout', label: 'Upload your doctor visit receipt', route: ''},
    {icon: 'time-square', label: 'Your ID expires in 3 weeks', route: ''},
    {icon: 'logout', label: 'Upload your doctor visit receipt', route: ''},
    {icon: 'time-square', label: 'Your ID expires in 3 weeks', route: ''},
    {icon: 'logout', label: 'Upload your doctor visit receipt', route: ''},
    {icon: 'time-square', label: 'Your ID expires in 3 weeks', route: ''},
    {icon: 'logout', label: 'Upload your doctor visit receipt', route: ''},
  ];

  return <View style={[
    {
      marginBottom: PixelScalable(24)
    }
  ]}>
    {
      // header
    }
    <View style={{
      marginBottom: PixelScalable(12)
    }}>
      <Text style={[
        {
          fontFamily: PlusJakartaSans_700,
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(16 * 24/16),
          color: '#32302C'
        }
      ]}>Upcoming Actions</Text>
    </View>

    {
      // the list:
    }
    <View>
      {
        actions.map((obj:IUpcommingAction, key:number)=>{
          return <TouchableOpacity 
            key={`upcoming-action-${key}`}
            onPress={()=>{
              // obj.route
            }}
            style={[
              {
                borderWidth: 1,
                borderColor: '#E6E6EC',
                borderStyle: "solid",
                backgroundColor: '#F5F5F5',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: PixelScalable(14),
                marginBottom: PixelScalable(8),
                borderRadius: PixelScalable(18)
              }
            ]}
            >
            <View style={[
              {
                marginRight: PixelScalable(12)
              }
            ]}>
              <ZIcon type={obj.icon} width={PixelScalable(24)} height={PixelScalable(24)} />
            </View>
            <View style={[
              {
                flex: 1
              }
            ]}>
              <Text style={[
                {
                  fontFamily: PlusJakartaSans_600,
                  fontSize: PixelScalable(16),
                  lineHeight: PixelScalable(16*1.4),
                  color: '#32302C'
                }
              ]}>{obj.label}</Text>
            </View>
            <View style={[
              {
                marginLeft: PixelScalable(12),
                alignItems: 'center', 
                justifyContent: 'center',
                width: PixelScalable(44),
                height: PixelScalable(44),
                borderRadius: PixelScalable(.5*44),
                backgroundColor: '#FFFFFF',
                borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(55, 53, 47, 0.09)"
              }
            ]}>
              <ZIcon 
                type="arrow-narrow-left" 
                width={PixelScalable(20)} 
                height={PixelScalable(20)}
                style={[
                  {
                    transform:[
                      {rotate: '180deg'}
                    ]
                  }
                ]}
                />
            </View>
          </TouchableOpacity>
        })
      }
    </View>

  </View>
}