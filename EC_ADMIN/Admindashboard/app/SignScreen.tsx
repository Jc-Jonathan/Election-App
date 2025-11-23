import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Heads from '@/components/Signscreen/Heads'
import Bodys from '@/components/Signscreen/Bodys'
const SignScreen = () => {
  return (
    <View style={styles.Container}>
      <View style={styles.headcontainer}>
        <Heads/>
      </View>
      <View style={styles.bodycontainer}>
        <Bodys/>
      </View>
    </View>
  )
}

export default SignScreen

const styles = StyleSheet.create({
  Container:{
    flex:1,
    width:'100%',
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#024205'
   },
   headcontainer:{
   flex:1,
   width:'100%',
   alignItems:'center',
    justifyContent:'center',
   marginBottom:5,
   },
   bodycontainer:{
     flex:1,
     width:'100%',
     justifyContent:'center',
     alignItems:'center',
     borderTopLeftRadius:25,
     borderTopRightRadius:25,
     backgroundColor: '#fff',
 }
})