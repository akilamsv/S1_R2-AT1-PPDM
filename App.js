import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={[styles.box, { backgroundColor: '#ffc9df' }]} /> 
      <View style={[styles.box, { backgroundColor: '#ff74b5' }]} />
      <View style={[styles.box, { backgroundColor: '#e02c74' }]} />
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7ecff', 
    flexDirection: 'row',      
    alignItems: 'center',     
    justifyContent: 'space-evenly', 
  },
  box: {
    width: 80,
    height: 80,
  },
});
