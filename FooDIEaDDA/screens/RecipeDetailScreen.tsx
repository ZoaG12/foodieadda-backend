import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import tw from 'twrnc';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

const RecipeDetailScreen = ({ route, navigation }: any) => {
  const { id } = route.params;
  const [recipe, setRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<'en' | 'hi' | 'gu'>('en');

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  const fetchRecipe = async () => {
    try {
      const response = await fetch(`http://10.154.135.53:3000/api/recipes/detail/${id}`);
      const data = await response.json();
      setRecipe(data.Recipe);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" color="#f59e0b" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <Text>Recipe not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={tw`flex-1 bg-white`} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: recipe.image }} style={{ width: '100%', height: hp(35) }} resizeMode="cover" />
      
      <View style={tw`p-5 -mt-5 bg-white rounded-t-3xl`}>
        <Text style={tw`text-3xl font-bold text-gray-800`}>{recipe.name}</Text>
        <Text style={tw`text-gray-500 font-medium mt-1`}>By {recipe.author} • ⏱ {recipe.time} • ⭐ {recipe.rating}</Text>

        <View style={tw`flex-row mt-6 mb-4`}>
          {['en', 'hi', 'gu'].map((lang) => (
            <TouchableOpacity 
              key={lang} 
              onPress={() => setLanguage(lang as any)}
              style={tw`px-4 py-2 mr-3 rounded-full ${language === lang ? 'bg-amber-500' : 'bg-gray-200'}`}
            >
              <Text style={tw`${language === lang ? 'text-white font-bold' : 'text-gray-600'}`}>
                {lang === 'en' ? 'English' : lang === 'hi' ? 'हिंदी' : 'ગુજરાતી'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={tw`text-xl font-bold text-gray-800 mt-4 mb-2`}>
          {language === 'en' ? 'Ingredients' : language === 'hi' ? 'सामग्री' : 'સામગ્રી'}
        </Text>
        {recipe.ingredients?.[language]?.map((item: string, index: number) => (
          <View key={index} style={tw`flex-row items-center mb-2`}>
            <View style={tw`h-2 w-2 bg-amber-500 rounded-full mr-3`} />
            <Text style={tw`text-gray-700 text-base`}>{item}</Text>
          </View>
        ))}

        <Text style={tw`text-xl font-bold text-gray-800 mt-6 mb-2`}>
          {language === 'en' ? 'Instructions' : language === 'hi' ? 'निर्देश' : 'સૂચનાઓ'}
        </Text>
        {recipe.instructions?.[language]?.map((step: string, index: number) => (
          <View key={index} style={tw`flex-row mb-4 pr-4`}>
            <Text style={tw`text-amber-500 font-bold mr-3 text-lg`}>{index + 1}.</Text>
            <Text style={tw`text-gray-700 text-base leading-6`}>{step}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default RecipeDetailScreen;
