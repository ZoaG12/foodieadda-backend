import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import tw from 'twrnc';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  CreateAccount: undefined;
};

import { API_URL } from '../config';

const Loginscreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Logged in successfully');
        navigation.navigate('Home');
      } else {
        Alert.alert('Error', data.message || 'Login failed');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Network error. Make sure the backend is running.');
    }
  };

  return (
    <View style={tw`flex-1 bg-white`}>
      <View style={tw`mt-40 items-center`}>
        <Text style={[tw`font-bold text-amber-500`, { fontSize: hp(5) }]}>Sign in</Text>
      </View>
      <View style={tw`mt-10 p-4`}>
        <TextInput
          style={tw`text-lg bg-gray-100 rounded-2xl p-4 mb-5 border border-gray-200`}
          placeholder='Email'
          value={email}
          onChangeText={setEmail}
          keyboardType='email-address'
          placeholderTextColor={'gray'}
          autoCapitalize='none'
        />
        <TextInput
          style={tw`text-lg bg-gray-100 rounded-2xl p-4 mb-8 border border-gray-200`}
          placeholder='Password'
          value={password}
          onChangeText={setPass}
          secureTextEntry={true}
          placeholderTextColor={'gray'}
        />
        
        <TouchableOpacity 
          style={tw`bg-amber-500 items-center rounded-2xl p-4 shadow-sm`}
          onPress={handleLogin}
        >
          <Text style={[tw`text-white font-bold`, { fontSize: hp(3) }]}>Submit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('CreateAccount')} style={tw`mt-6 items-center`}>
          <Text style={tw`text-gray-600 text-lg`}>
            Don't have an Account? <Text style={tw`text-amber-500 font-bold`}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Loginscreen;