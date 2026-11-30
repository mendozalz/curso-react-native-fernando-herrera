import {  Pressable, Text, StyleSheet } from 'react-native'

interface Props{
    label: string;
    position?: 'left' | 'right';
    onPress?: () => void;
    onLongPress?: () => void;
}

export default function Button({label, onLongPress, onPress, position='right'}: Props) {
  return (
    <Pressable 
      style={({
        pressed
      })=>[styles.button, 
        position == 'right' ? styles.positionRight : styles.positionLeft,
        pressed ? {opacity: 0.7} : {opacity: 1}
    ]}
      onPress={onPress}
      onLongPress={onLongPress}
      >
        <Text 
        style={styles.buttonText}
        >{label}</Text>
      </Pressable>
  )
}


const styles = StyleSheet.create({
    button:{
        position: 'absolute',
        bottom: 20,
        backgroundColor: '#65558f',
        padding: 20,
        borderRadius: 15,
        shadowColor: '#000', // IOS
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.3,
        elevation: 3
      },
      buttonText:{
        fontSize: 20,
        color: 'white'
      },
      positionRight: {
        right: 20
      },
      positionLeft:{
        left: 20
      }
})