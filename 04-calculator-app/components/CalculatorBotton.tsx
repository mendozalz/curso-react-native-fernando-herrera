import { Colors } from "@/constants/theme";
import * as Haptics from 'expo-haptics';
import { Pressable, Text } from "react-native";
import { globalStyles } from "../styles/global-styles";

interface Props{
    label: string;
    color?: string;
    blackText?: boolean;
    btnDouble?: boolean; 
    onPress: () => void
}

const CalculatorBoton = ({
  label, 
  color= Colors.darkGray, 
  blackText=false, 
  btnDouble=false,
  onPress}: Props) => {
  return (

      <Pressable style={({pressed})=>({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 1,
        width: btnDouble ? 180 : 80,
        fontFamily: 'SpaceMono'
      })} onPress={() => {
          Haptics.selectionAsync();
          onPress();
          }}>
        <Text 
        style={
          {
            ...globalStyles.buttonText,
            color: blackText ? 'black' : 'white',

        }}
        >{label}</Text>
      </Pressable>

  )
}

export default CalculatorBoton