import Body from '@/components/Home/Body'
import Head from '@/components/Home/Head'
import React from 'react'
import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Home = () => {
  return (
    <View style={styles.container}>
      {/*Head to display text and Button*/}
      <View style={styles.headcontainer}>
        <Head/>
      </View>

      {/*Body to display Number of incambians to be elected */}
      <SafeAreaView style={styles.bodycontainer}>
        <Body/>
      </SafeAreaView>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container:{
    flex:1,
    width:'100%',
    alignItems:'center',
    backgroundColor:'white'
  },
  headcontainer:{
    alignItems:'center',
    width:'100%',
    marginTop:5,
    height:267,
    
  },
  bodycontainer:{
    flex:1,
    width:'100%',
  },
  scrollContainer: {
    flex: 1, // Takes remaining space after header
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1, // Ensures scrolling if content is larger
    paddingBottom: 80, // Extra space to avoid overlapping with bottom tabs
  },
})