import React from "react";
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import VotingScreen from "@/app/Votingscreen";
import SignScreen from "@/app/SignScreen";
import Personalinfo from "@/app/Personalinfo";
import OtpScreen from "@/app/OtpScreen";
import FacescansignUp from "@/app/FacescansignUp";
import Welcomingscreen from "@/app/Welcomingscreen";
import Home from "@/app/Home";
import SignUpScreen from "@/app/SignUpScreen";
import FacescanSignIn from "@/app/FacescanSignIn";
import MessageScreen from "@/app/MessageScreen";
const stack = createNativeStackNavigator();

const NavigationStack = ()=>{
  return(
    <stack.Navigator>
      <stack.Screen name="Home" component={Home}/>
      <stack.Screen name="VotingScreen" component={VotingScreen}/>
      <stack.Screen name="SignScreen" component={SignScreen}/>
      <stack.Screen name="SignUp" component={SignUpScreen}/>
      <stack.Screen name="Personalinfo" component={Personalinfo}/>
      <stack.Screen name="OtpScreen" component={OtpScreen}/>
      <stack.Screen name="FacescansignUp" component={FacescansignUp}/>
      <stack.Screen name='MessageScreen' component={MessageScreen}/>
      <stack.Screen name="FacescanSignIn" component={FacescanSignIn}/>
      <stack.Screen name="Welcomingscreen" component={Welcomingscreen}/>
    </stack.Navigator>
  )
}
 export default NavigationStack