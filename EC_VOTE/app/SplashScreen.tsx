import { StyleSheet, Text, View , Image} from 'react-native'
import React from 'react'

const SplashScreen = () => {
  return (
    <View style={styles.splashscreenedit}>
      <Image source={require('@/assets/images/logo.jpeg')} style={styles.imagedit}/>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  splashscreenedit:{
    width:'100%',
    flex:1,
    alignItems:'center',
    alignContent:'center',
   },
   imagedit:{
     width: 250, 
     height: 250,
     resizeMode: 'cover',
     borderRadius: 10,
     shadowColor: "#000",
     shadowOpacity: 2,
     shadowOffset: { width: 1, height: 2 },
     shadowRadius: 5,
     elevation: 8, 
     position:'absolute',
     bottom:'41%'
   }
})