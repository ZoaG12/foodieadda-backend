import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import tw, { style } from 'twrnc'; // Tailwind for React Native
import Welcomescreen from './screens/Welcomescreen'  
import Homescreen from './screens/Homescreen';
import VegetarianScreen from './screens/VegetarianScreen';
import NonVegetarianScreen from './screens/NonVegetarianScreen';
import GlutenFreeScreen from './screens/GlutenFreeScreen';
import VeganScreen from './screens/VeganScreen';
import JainFoodScreen from './screens/JainFoodScreen';
import Loginscreen from './screens/Loginscreen';
import CreateAccountscreen from './screens/CreateAccountscreen';
import RecipeDetailScreen from './screens/RecipeDetailScreen';
import { registerForPushNotificationsAsync, scheduleDailyNotifications } from './services/NotificationService';

const Stack = createNativeStackNavigator(); 
export default function App() {

  useEffect(() => {
    registerForPushNotificationsAsync().then(() => {
      scheduleDailyNotifications();
    });
  }, []);

  return (
    
<NavigationContainer>
  <Stack.Navigator initialRouteName="Welcome"  >
    <Stack.Screen name="Welcome" component={Welcomescreen} options={{headerShown:false}} />
    <Stack.Screen name='Login' component={Loginscreen} options={{headerShown:false}}/>  
    <Stack.Screen name='CreateAccount' component={CreateAccountscreen} options={{headerShown:false}}/>  
    <Stack.Screen name="Home" component={Homescreen}  options={{headerShown:false}}/>
    <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} options={{headerTitle: '', headerTransparent: true, headerTintColor: 'white'}} />
    <Stack.Screen name="Vegetarian" component={VegetarianScreen} />
    <Stack.Screen name="NonVegetarian" component={NonVegetarianScreen} />
    <Stack.Screen name="GlutenFree" component={GlutenFreeScreen} />
    <Stack.Screen name="Vegan" component={VeganScreen} />
    <Stack.Screen name="JainFood" component={JainFoodScreen} />
  </Stack.Navigator>
</NavigationContainer>
  );
}

