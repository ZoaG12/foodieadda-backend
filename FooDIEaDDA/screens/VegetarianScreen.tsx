import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import tw from 'twrnc';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

type Recipe = {
  id: number;
  name: string;
  image: string;
  time: string;
  rating: number;
  author: string;
};

import { API_URL } from '../config';

const VegetarianScreen = () => {
  const navigation = useNavigation<any>();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await fetch(`${API_URL}/recipes/Vegetarian`);
      const data = await response.json();
      setRecipes(data.Recipes || []);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Recipe }) => (
    <TouchableOpacity onPress={() => navigation.navigate('RecipeDetail', { id: item.id })} style={tw`bg-white rounded-2xl mb-6 shadow-md overflow-hidden mx-4`}>
      <Image source={{ uri: item.image }} style={{ width: '100%', height: hp(25) }} resizeMode="cover" />
      <View style={tw`p-4`}>
        <Text style={tw`text-xl font-bold text-gray-800 mb-2`}>{item.name}</Text>
        <View style={tw`flex-row justify-between items-center`}>
          <Text style={tw`text-gray-500 font-medium`}>⏱ {item.time}</Text>
          <Text style={tw`text-amber-500 font-bold`}>⭐ {item.rating}</Text>
        </View>
        <Text style={tw`text-gray-400 mt-2 text-sm`}>By {item.author}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={tw`flex-1 bg-gray-50 pt-10`}>
      <Text style={tw`text-3xl font-bold text-center text-amber-500 mb-6`}>Vegetarian Recipes</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#f59e0b" style={tw`mt-20`} />
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={tw`pb-10`}
          ListEmptyComponent={
            <Text style={tw`text-center text-gray-500 mt-10 text-lg`}>No recipes found.</Text>
          }
        />
      )}
    </View>
  );
};

export default VegetarianScreen;
