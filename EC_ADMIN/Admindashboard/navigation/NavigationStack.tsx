import React from "react";
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SignScreen from "@/app/SignScreen";
import Home from "@/app/Home";
import Candidates from "@/app/Candidates";
import  EditCandidate from '@/app/EditCandidates'
import EditTime from "@/app/EditTime"
import EditVotersRoll from "@/app/EditVotersRoll"
import ManageSignUp from "@/app/ManageSignUp"
import VotersRoll from "@/app/VotersRoll"
const stack = createNativeStackNavigator();

const NavigationStack = ()=>{
  return(
    <stack.Navigator>
      <stack.Screen name="Home" component={Home}/>
      <stack.Screen name="SignScreen" component={SignScreen}/>
      <stack.Screen name="Candidates" component={Candidates}/>
      <stack.Screen name="EditCandidate" component={EditCandidate}/>
      <stack.Screen name="EditTime" component={EditTime}/>
      <stack.Screen name="EditVotersRoll" component={EditVotersRoll}/>
      <stack.Screen name="ManageSignUp" component={ManageSignUp}/>
      <stack.Screen name="VotersRoll" component={VotersRoll}/>
    </stack.Navigator>
  )
}
 export default NavigationStack