import { Text, View ,StyleSheet} from "react-native";
import { useEffect, useState } from "react";
import NavigationStack from "@/navigation/NavigationStack";
import SplashScreen from "./SplashScreen";
import SignScreen from "./SignScreen";

export default function Index() {

  const [isSplash, setIsSplash] = useState(true); // Default to true to show splash initially

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplash(false);
    }, 10300); // 300 ms delay

    return () => clearTimeout(timer); // Cleanup timeout on unmount
  }, []); // Empty dependency array to run only once

  return (
    <View style={styles.Container}>
       {isSplash ? <SplashScreen/> : <SignScreen/>}
       <NavigationStack/>
    </View>
  );
}

const styles = StyleSheet.create({
  Container: {
    width:'100%',
    minHeight: '210%',
    alignItems: "center",
    backgroundColor: "#024205",
  },
});