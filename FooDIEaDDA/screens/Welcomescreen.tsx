import React from 'react';
import { View, Text, StatusBar ,Image, TouchableOpacity } from 'react-native';
  import tw, { style } from 'twrnc'; // Tailwind for React Native
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
};

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const Welcomescreen = ({ navigation }: WelcomeScreenProps) => {
  function navi(){
    navigation.navigate('Login' as any)
  }
  return (
   <View style={tw`flex-1 justify-center items-center bg-amber-500`}>
    <StatusBar barStyle={'light-content'}/> 
      <View style={tw`bg-white/20 rounded-full p-10 `}>
      <View style={tw`bg-white/20 rounded-full p-8 `}>
      <Image source={require('../assets/images/foodlogo.png')} style={[tw`rounded-full elevation-20`,{width:200 , height:200}]}/>
    </View>
      </View>
      <View style={tw`flex items-center pt-10 `}>
        <Text style={tw`text-white font-bold text-6xl tracking-widest`}>Foody</Text>
        <Text style={tw`text-white  text-lg font-medium  pt-5`}>Welcome to our FoodieAdda </Text>
        <TouchableOpacity style={[tw`bg-blue-700 w-auto rounded-full p-5 mt-10 ` ,{width:'100%'}]} onPress={navi} >
          <Text style={tw`text-white text-3xl font-bold ` }> Explore</Text>
        </TouchableOpacity>
      </View>
   </View>
  );
}
export default Welcomescreen;