import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const Heads = () => {
  return (
    <View style={styles.Container}>
      
      <Image source={require('@/assets/images/logo.jpeg')} style={styles.image}/>
      
    </View>
  )
}

export default Heads

const styles = StyleSheet.create({
  Container:{
     width:'65%',
     height:'85%',
     marginTop:5,
     alignItems:'center',
     justifyContent:'center',
     marginBottom:5,
  },
  image:{
    marginTop:1,
    width:"100%",
    height:"80%",
    borderRadius:10
  },
})