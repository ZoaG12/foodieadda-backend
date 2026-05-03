import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import tw from 'twrnc';
import { BellIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline';

// Define Category type
type Category = {
  id: number;
  name: string;
  image: string;
};

// Define your stack params for navigation typing
type RootStackParamList = {
  Home: undefined;
  Vegetarian: undefined;
  NonVegetarian: undefined;
  GlutenFree: undefined;
  Vegan: undefined;
  JainFood: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const Homescreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [data, setData] = useState<Category[]>([]);

  const getData = async () => {
    try {
      const url = 'http://10.154.135.53:3000/api/categories';
      const response = await fetch(url);
      const result = await response.json();
      setData(result.Categories);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const renderItem = ({ item }: { item: Category }) => {
    const handlePress = () => {
      // Navigate to the right screen based on category name
      switch (item.name) {
        case 'Vegetarian':
          navigation.navigate('Vegetarian');
          break;
        case 'Non-Vegetarian':
          navigation.navigate('NonVegetarian');
          break;
        case 'Gluten-Free':
          navigation.navigate('GlutenFree');
          break;
        case 'Vegan':
          navigation.navigate('Vegan');
          break;
        case 'Jain Food':
          navigation.navigate('JainFood');
          break;
        default:
          console.warn('No screen defined for:', item.name);
      }
    };

    return (
      <View
        key={item.id}
        style={[
          tw`mb-5 rounded-xl overflow-hidden bg-gray-100 shadow`,
          { width: wp('90%'), alignSelf: 'center' },
        ]}
      >
        <TouchableOpacity onPress={handlePress}>
          <Image
            source={{ uri: item.image }}
            style={{ width: '100%', height: hp('25%') }}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <Text style={tw`text-lg font-semibold text-center p-3`}>
          {item.name}
        </Text>
      </View>
    );
  };

  const ListHeader = () => (
    <View>
      {/* Top section */}
      <View style={tw`mx-4 flex-row justify-between items-center mb-6 mt-14`}>
        <Image
          source={require('../assets/images/user-profile.png')}
          style={{ height: hp(7), width: hp(7), borderRadius: hp(3.5) }}
        />
        <BellIcon size={hp(4)} color={'gray'} />
      </View>

      {/* Welcome Text */}
      <View style={tw`mx-4 mb-2`}>
        <Text style={[tw`text-neutral-600`, { fontSize: hp(1.7) }]}>Hello</Text>
        <Text style={[tw`text-neutral-600 font-semibold`, { fontSize: hp(3.8) }]}>
          It's Time to Show Good
        </Text>

        <Text style={[tw`text-amber-400 font-bold`, { fontSize: hp(3.8) }]}>Prestige</Text>

      </View>

      {/* Search Bar */}
      <View style={tw`mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mt-2 mb-4`}>
        <TextInput
          placeholder="Search Recipe"
          placeholderTextColor={'gray'}
          style={[tw`flex-1 text-base pl-3 tracking-wider`, { fontSize: hp(1.7) }]}
        />
        <View style={tw`bg-white p-3 rounded-full`}>
          <MagnifyingGlassIcon size={hp(2.5)} strokeWidth={3} color={'orange'} />
        </View>
      </View>
    </View>
  );

  return (
    <View style={tw`flex-1 bg-white`}>
      <StatusBar style="dark" />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={tw`pb-10`}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Homescreen;
