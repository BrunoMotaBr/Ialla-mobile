import { View } from "react-native";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";


export default function GradientMask({ children, size = 30, focused }) {
  const colors = focused ? ["#FF7A00", "#FFD400"] : ["#BDBDBD", "#E0E0E0"];
  return (
    <MaskedView
      maskElement={
        <View style={{ alignItems: "center", justifyContent: "center" }}>
          {children}
        </View>
      }
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ width: size, height: size }}
      />
    </MaskedView>
  );
}