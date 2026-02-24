import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput } from 'react-native';
import { Button } from 'react-native-web';

export default function App() {

  const [radius, setRadius] = useState('');
  const [height, setHeight] = useState('');
  const [volume, setVolume] = useState('');

  const startCalcVolume = () => {
    const calculatedVolume = calcVolume(radius, height);
    setVolume(calculatedVolume.toString());
    
  }

  function calcVolume(radius, height) {
    return (1.0/3.0 *Math.pow(radius,2) * Math.PI * height);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
          <Text style={styles.headerText}>Kör alapú kúp térfogata</Text>
      </View>
      
      <View style={styles.body}>
        <Image
          source={require('./assets/kor_alapu_kup.png')}
          style={{ width: 200, height: 300 }}
        /> 
        <View style={styles.inputBox}> 
          <Text style={styles.bodyText}>Sugár</Text>
          <TextInput
            style={styles.input}
            onChangeText={text => setRadius(text)}
            value={radius}
          />
        </View>
        <View style={styles.inputBox}> 
          <Text style={styles.bodyText}>Magasság</Text>
          <TextInput
            style={styles.input}
            onChangeText={text => setHeight(text)}
            value={height}
          />
        </View>
        <View style={styles.inputBox}> 
          <Text style={styles.bodyText}>Térfogat</Text>
          <TextInput
            style={styles.input}
            value={volume}
          />
        </View>
        
        <Button 
        title="Számít" 
        onPress={() => {startCalcVolume()}}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Bartha Levente, 2026-02-24, II-N</Text>
      </View> 
      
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

  body: {
    flex: 2,
    width: '80%',
    alignItems: 'center',

  },

  bodyText: {
    color: 'navy',
    fontSize: 24,
  },

  innerView: {
    width: 100,
    height: 100,
    backgroundColor: 'lightblue',
  },

  header: {
    width: '100%',
    padding: 10,
    backgroundColor: '#238ba9',
  },

  headerText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  input: {
    borderColor: 'green',
    borderWidth: 2,
    width: '80%',
    backgroundColor: 'lightgreen',
    height: 30,
  },
  inputBox: {
    alignItems: 'center',
    width: '100%',
  },
});
