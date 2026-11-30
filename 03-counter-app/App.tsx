import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from './components/Button';

export default function App() {

  const [count, setCount] = useState(15)

  return (
    <View style={styles.container}>
      <Text style={styles.textHuge}>{count}</Text>

      <Button 
      label='+1'
      onPress={() => setCount(count+1)}
      onLongPress={()=> setCount(0)}
      />
      <Button 
      label='Reset'
      onPress={() => setCount(0)}
      position='left'
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHuge:{
    fontSize: 120,
    fontWeight: '300'
  },
  
});
