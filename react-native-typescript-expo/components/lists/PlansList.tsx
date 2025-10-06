import { useEffect, useState } from "react";
import { PixelRatio, View } from "react-native";
import {
  // DemoSubscribtions, 
  EPlanType,
  IPlan
} from "../../interface/Subscribtion";
import PlansListItem from "./PlansListItem";
import { PixelScalable } from "../../hooks/Template";
import { useGlobalContext } from "../../context/GlobalContext";

export default function PlansList() {

  // const [plans, set_plans] = useState<IPlan[]>([]);
  const {
    subscriptions
  } = useGlobalContext();

  useEffect(() => {
    // set_plans( DemoSubscribtions );
  }, []);

  return <View style={[
    {
      marginBottom: PixelScalable(30)
    }
  ]}>
    {
      subscriptions.map((plan: IPlan, key: number) => {
        return <PlansListItem
          key={`plan-item-${key}`}
          plan={plan}
          style={[
            (key === subscriptions.length - 1 ? {
              marginBottom: 0
            } : {})
          ]}
        />
      })
    }
  </View>
}