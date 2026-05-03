require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Recipe = require('./models/Recipe');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI;

const categories = [
  { id: 1, name: 'Vegetarian', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60' },
  { id: 2, name: 'Non-Vegetarian', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60' },
  { id: 3, name: 'Gluten-Free', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&auto=format&fit=crop&q=60' },
  { id: 4, name: 'Vegan', image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=500&auto=format&fit=crop&q=60' },
  { id: 5, name: 'Jain Food', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo_CERuhzgbLpwnZltO97l-D7LF3SLM2dn8g&s' }
];

const recipes = [
  // ================= VEGETARIAN =================
  { id: 1, category: 'Vegetarian', name: 'Paneer Tikka', image: 'https://cdn.prod.website-files.com/65e2ec4e51f6693a3af9151d/660bbc2bf96bfa42f8c93333_f0ef7b68-009e-4c37-bdd5-f67ca31339eb.webp', time: '30 min', rating: 4.8, author: 'Chef Sanjeev' },
  { id: 2, category: 'Vegetarian', name: 'Aloo Gobi', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSByXvj_qWoW_NYw8auPAuyZq3cc4AnkLjeYQ&s', time: '40 min', rating: 4.5, author: 'Chef Kunal' },
  { id: 3, category: 'Vegetarian', name: 'Palak Paneer', image: 'https://beextravegant.com/wp-content/uploads/2021/08/Palak-paneer-7-edited.jpg', time: '35 min', rating: 4.9, author: 'Chef Vikas' },
  { id: 4, category: 'Vegetarian', name: 'Malai Kofta', image: 'https://www.cookwithmanali.com/wp-content/uploads/2020/03/Malai-Kofta-Recipe-500x500.jpg', time: '50 min', rating: 4.7, author: 'Chef Tarla' },
  { id: 5, category: 'Vegetarian', name: 'Dal Makhani', image: 'https://img-cdn.publive.online/fit-in/640x430/filters:format(webp)/sanjeev-kapoor/media/media_files/2025/01/18/5xQ8A9znNhOr4CmIxTNf.JPG', time: '60 min', rating: 4.9, author: 'Chef Ranveer' },
  { id: 6, category: 'Vegetarian', name: 'Vegetable Biryani', image: 'https://www.cookingcarnival.com/wp-content/uploads/2025/09/Vegetable-Dum-Biryani-5-500x500.jpg', time: '45 min', rating: 4.6, author: 'Chef Shipra' },
  { id: 7, category: 'Vegetarian', name: 'Chole Bhature', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9iTmuWENWoVtoBf5yum0NGoS0y19IrRlZfQ&s', time: '55 min', rating: 4.8, author: 'Chef Harpal' },
  { id: 8, category: 'Vegetarian', name: 'Bhindi Masala', image: 'https://myfoodstory.com/wp-content/uploads/2025/03/Bhindi-Masala-2.jpg', time: '25 min', rating: 4.4, author: 'Chef Pankaj' },
  { id: 9, category: 'Vegetarian', name: 'Baingan Bharta', image: 'https://www.kuchpakrahahai.in/wp-content/uploads/2016/05/Baingan-Bharta-Recipe.jpg', time: '40 min', rating: 4.5, author: 'Chef Sanjeev' },
  { id: 10, category: 'Vegetarian', name: 'Kadhai Paneer', image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/kadai-paneer-recipe.jpg', time: '35 min', rating: 4.7, author: 'Chef Kunal' },

  // ================= NON-VEGETARIAN =================
  { id: 11, category: 'Non-Vegetarian', name: 'Chicken Biryani', image: 'https://vismaifood.com/storage/app/uploads/public/e12/7b7/127/thumb__1200_0_0_0_auto.jpg', time: '60 min', rating: 4.9, author: 'Chef Ranveer' },
  { id: 12, category: 'Non-Vegetarian', name: 'Mutton Curry', image: 'https://static.toiimg.com/photo/63201465.cms', time: '90 min', rating: 4.7, author: 'Chef Vikas' },
  { id: 13, category: 'Non-Vegetarian', name: 'Butter Chicken', image: 'https://static.toiimg.com/thumb/74654861.cms?width=573&height=430', time: '45 min', rating: 4.8, author: 'Chef Sanjeev' },
  { id: 14, category: 'Non-Vegetarian', name: 'Fish Tikka', image: 'https://spicecravings.com/wp-content/uploads/2019/08/Fish-Tikka-6-500x500.jpg', time: '30 min', rating: 4.6, author: 'Chef Kunal' },
  { id: 15, category: 'Non-Vegetarian', name: 'Prawn Masala', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT319B2N9ayQJpiLvuZMZ_2TPZoei5_Wxtbjw&s', time: '35 min', rating: 4.8, author: 'Chef Ranveer' },
  { id: 16, category: 'Non-Vegetarian', name: 'Chicken Korma', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIsaYlUdEshrpxwUfod5y8LRNDa5LLVwB3qw&s', time: '50 min', rating: 4.7, author: 'Chef Tarla' },
  { id: 17, category: 'Non-Vegetarian', name: 'Mutton Rogan Josh', image: 'https://headbangerskitchen.com/wp-content/uploads/2024/08/ROGANJOSH-H2.jpg', time: '80 min', rating: 4.9, author: 'Chef Vikas' },
  { id: 18, category: 'Non-Vegetarian', name: 'Tandoori Chicken', image: 'https://theartisticcook.com/wp-content/uploads/2025/04/Chicken-Tangdi-Kebab-scaled.jpg', time: '40 min', rating: 4.8, author: 'Chef Sanjeev' },
  { id: 19, category: 'Non-Vegetarian', name: 'Egg Curry', image: 'https://www.whiskaffair.com/wp-content/uploads/2020/04/Kerala-Style-Egg-Curry-2-3.jpg', time: '25 min', rating: 4.5, author: 'Chef Pankaj' },
  { id: 20, category: 'Non-Vegetarian', name: 'Chicken 65', image: 'https://static.toiimg.com/thumb/msid-123095300,width-1280,height-720,resizemode-4/123095300.jpg', time: '30 min', rating: 4.6, author: 'Chef Harpal' },

  // ================= VEGAN =================
  { id: 21, category: 'Vegan', name: 'Vegan Salad', image: 'https://cupfulofkale.com/wp-content/uploads/2023/05/Vegan-Greek-Salad-720x720.jpg', time: '15 min', rating: 4.6, author: 'Chef Jamie' },
  { id: 22, category: 'Vegan', name: 'Tofu Stir Fry', image: 'https://www.midwestliving.com/thmb/rrI2Z1Wlfa_axLHEicoF8w39TZA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Capture-One-Session1353-1_green-bean-tofu-stir-fry-ae58438831f34cfeacdae75568c68172.jpg', time: '20 min', rating: 4.7, author: 'Chef Gordon' },
  { id: 23, category: 'Vegan', name: 'Vegan Buddha Bowl', image: 'https://www.eatingbirdfood.com/wp-content/uploads/2022/04/buddha-bowl-hero.jpg', time: '25 min', rating: 4.8, author: 'Chef Alice' },
  { id: 24, category: 'Vegan', name: 'Chickpea Curry', image: 'https://images.immediate.co.uk/production/volatile/sites/30/2020/08/kadala-curry-fad4df3.jpg', time: '30 min', rating: 4.5, author: 'Chef Vikas' },
  { id: 25, category: 'Vegan', name: 'Vegan Pancakes', image: 'https://cdn.loveandlemons.com/wp-content/uploads/2023/02/vegan-pancakes.jpg', time: '20 min', rating: 4.9, author: 'Chef Jamie' },
  { id: 26, category: 'Vegan', name: 'Mushroom Risotto', image: 'https://foxeslovelemons.com/wp-content/uploads/2024/11/Creamy-Mushroom-Risotto-Foxes-Love-Lemons.jpg', time: '40 min', rating: 4.7, author: 'Chef Ranveer' },
  { id: 27, category: 'Vegan', name: 'Roasted Vegetables', image: 'https://mayihavethatrecipe.com/wp-content/uploads/2021/03/Roasted-Vegetables-SQUARE-2.jpg', time: '35 min', rating: 4.6, author: 'Chef Kunal' },
  { id: 28, category: 'Vegan', name: 'Vegan Brownies', image: 'https://www.texanerin.com/content/uploads/2021/04/paleo-vegan-brownies-full.jpg', time: '45 min', rating: 4.8, author: 'Chef Alice' },
  { id: 29, category: 'Vegan', name: 'Lentil Soup', image: 'https://www.eatingwell.com/thmb/Z0BEeziNOHha8XZVXMdIHdi1Y8Q=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/7873236-vegan-lentil-soup-beauty-square-8ef4353751bf43718bc31c8b75ac1f37.jpg', time: '30 min', rating: 4.7, author: 'Chef Jamie' },
  { id: 30, category: 'Vegan', name: 'Avocado Toast', image: 'https://www.spendwithpennies.com/wp-content/uploads/2022/09/Avocado-Toast-SpendWithPennies-1.jpg', time: '10 min', rating: 4.9, author: 'Chef Gordon' },

  // ================= JAIN FOOD =================
  { id: 31, category: 'Jain Food', name: 'Jain Pav Bhaji', image: 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/jain_pav_bhaji.webp', time: '45 min', rating: 4.8, author: 'Chef Tarla' },
  { id: 32, category: 'Jain Food', name: 'Raw Banana Kofta', image: 'https://media.sailusfood.com/wp-content/uploads/2013/05/raw-banana-kofta-curry.jpg', time: '50 min', rating: 4.6, author: 'Chef Sanjeev' },
  { id: 33, category: 'Jain Food', name: 'Jain Chole', image: 'https://bhojmasale.com/cdn/shop/articles/jain-chole-masala-747163_1024x1024.jpg?v=1739153124', time: '40 min', rating: 4.7, author: 'Chef Kunal' },
  { id: 34, category: 'Jain Food', name: 'Tomato Soup', image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/11/tomato-soup-recipe-500x500.jpg', time: '25 min', rating: 4.5, author: 'Chef Tarla' },
  { id: 35, category: 'Jain Food', name: 'Jain Dal Makhani', image: 'https://static.toiimg.com/thumb/53097626.cms?width=1200&height=900', time: '55 min', rating: 4.9, author: 'Chef Vikas' },
  { id: 36, category: 'Jain Food', name: 'Paneer Butter Masala (Jain)', image: 'https://www.funfoodfrolic.com/wp-content/uploads/2020/10/Paneer-Makhani-Thumbnail.jpg', time: '35 min', rating: 4.8, author: 'Chef Sanjeev' },
  { id: 37, category: 'Jain Food', name: 'Khandvi', image: 'https://rakskitchen.net/wp-content/uploads/2013/11/10921796334_c5b1f9fcda_z-500x375.jpg', time: '40 min', rating: 4.6, author: 'Chef Tarla' },
  { id: 38, category: 'Jain Food', name: 'Dhokla', image: 'https://myfoodstory.com/wp-content/uploads/2025/08/White-Dhokla-3.jpg', time: '30 min', rating: 4.7, author: 'Chef Kunal' },
  { id: 39, category: 'Jain Food', name: 'Jain Vada Pav', image: 'https://content.jdmagicbox.com/comp/def_content/vada-pav-centres/uw10ayphq9-vada-pav-centres-10-qyhft-250.jpg', time: '25 min', rating: 4.5, author: 'Chef Vikas' },
  { id: 40, category: 'Jain Food', name: 'Moong Dal Halwa', image: 'https://i.ytimg.com/vi/TkJXCNPyY_4/sddefault.jpg', time: '60 min', rating: 4.9, author: 'Chef Tarla' },

  // ================= GLUTEN-FREE =================
  { id: 41, category: 'Gluten-Free', name: 'Quinoa Salad', image: 'https://www.chelseasmessyapron.com/wp-content/uploads/2019/01/GREEK-QUINOA-SALAD-CHELSEASMESSYAPRON-1200-2.jpg', time: '15 min', rating: 4.8, author: 'Chef Alice' },
  { id: 42, category: 'Gluten-Free', name: 'Grilled Salmon', image: 'https://whatmollymade.com/wp-content/uploads/2025/06/grilled-salmon-4.jpg', time: '25 min', rating: 4.9, author: 'Chef Gordon' },
  { id: 43, category: 'Gluten-Free', name: 'Gluten-Free Pizza', image: 'https://res.cloudinary.com/hksqkdlah/image/upload/c_fill,dpr_2.0,f_auto,fl_lossy.progressive.strip_profile,g_faces:auto,h_599,q_auto:low/20579_sfs-gluten-free-pizza-37', time: '40 min', rating: 4.7, author: 'Chef Jamie' },
  { id: 44, category: 'Gluten-Free', name: 'Cauliflower Rice', image: 'https://www.simplyrecipes.com/thmb/ImDqTj34qcP7e02DPSbmgqSnBh0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2019__01__HT-Cauliflower-Rice-LEAD-5-bdaff78e5155414486675b7f90fa3782.jpg', time: '20 min', rating: 4.5, author: 'Chef Alice' },
  { id: 45, category: 'Gluten-Free', name: 'Zucchini Noodles', image: 'https://afoodcentriclife.com/wp-content/uploads/2014/06/Zucchini-Noodles-with-Roasted-Tomatoes-500x500.jpg', time: '15 min', rating: 4.6, author: 'Chef Gordon' },
  { id: 46, category: 'Gluten-Free', name: 'Gluten-Free Brownies', image: 'https://glutenfreeonashoestring.com/wp-content/uploads/2023/04/Gluten-free-brownies-chewy-1.jpg', time: '45 min', rating: 4.8, author: 'Chef Jamie' },
  { id: 47, category: 'Gluten-Free', name: 'Chicken and Rice', image: 'https://diethood.com/wp-content/uploads/2018/08/garlic-butter-chicken-rice-5.jpg', time: '35 min', rating: 4.7, author: 'Chef Vikas' },
  { id: 48, category: 'Gluten-Free', name: 'Stuffed Peppers', image: 'https://danosseasoning.com/wp-content/uploads/2024/12/stuffed-bell-peppers-recipe-1024x759.jpg', time: '50 min', rating: 4.6, author: 'Chef Alice' },
  { id: 49, category: 'Gluten-Free', name: 'Gluten-Free Pancakes', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwTKIbqqvDL5D57CxrXTl2bZI_Tff106n40w&s', time: '20 min', rating: 4.8, author: 'Chef Gordon' },
  { id: 50, category: 'Gluten-Free', name: 'Roasted Chicken', image: 'https://www.simplyorganic.com/media/wysiwyg/tmp/original-rotisserie-oven-whole-chicken-mobile.jpg', time: '60 min', rating: 4.9, author: 'Chef Ranveer' },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Category.deleteMany({});
    await Recipe.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Insert new data
    await Category.insertMany(categories);

    const RECIPE_DETAILS = {
      1: { // Paneer Tikka
        ingredients: {
          en: ['500g Paneer cubes', '1 cup Hung curd', '2 tbsp Ginger-garlic paste', '1 tbsp Mustard oil', '2 tsp Kashmiri red chili powder', '1 tsp Garam masala', 'Onion & Bell pepper chunks', 'Salt to taste'],
          hi: ['500 ग्राम पनीर के टुकड़े', '1 कप गाढ़ा दही', '2 बड़े चम्मच अदरक-लहसुन का पेस्ट', '1 बड़ा चम्मच सरसों का तेल', '2 छोटे चम्मच कश्मीरी लाल मिर्च पाउडर', '1 छोटा चम्मच गरम मसाला', 'प्याज और शिमला मिर्च के टुकड़े', 'नमक स्वादानुसार'],
          gu: ['500 ગ્રામ પનીરના ટુકડા', '1 કપ બાંધેલું દહીં', '2 ચમચી આદુ-લસણની પેસ્ટ', '1 ચમચી સરસવનું તેલ', '2 ચમચી કાશ્મીરી લાલ મરચું પાવડર', '1 ચમચી ગરમ મસાલો', 'ડુંગળી અને કેપ્સિકમના ટુકડા', 'સ્વાદ મુજબ મીઠું']
        },
        instructions: {
          en: ['Mix curd, spices, oil, and paste in a bowl.', 'Add paneer and vegetables, coat well, and marinate for 1 hour.', 'Skewer the pieces and grill or bake at 200°C for 15-20 mins.', 'Sprinkle chaat masala and serve hot with chutney.'],
          hi: ['एक कटोरे में दही, मसाले, तेल और पेस्ट मिलाएं।', 'पनीर और सब्जियां डालें, अच्छी तरह मिलाएं और 1 घंटे के लिए मैरीनेट करें।', 'टुकड़ों को सींक में लगाकर 200 डिग्री सेल्सियस पर 15-20 मिनट तक ग्रिल या बेक करें।', 'चाट मसाला छिड़कें और चटनी के साथ गरमागरम परोसें।'],
          gu: ['એક બાઉલમાં દહીં, મસાલા, તેલ અને પેસ્ટ મિક્સ કરો.', 'પનીર અને શાકભાજી ઉમેરો, સારી રીતે કોટ કરો અને 1 કલાક માટે મેરીનેટ કરો.', 'ટુકડાઓને સ્કીવરમાં ભરાવીને 200°C પર 15-20 મિનિટ માટે ગ્રીલ અથવા બેક કરો.', 'ચાટ મસાલો છાંટો અને ચટણી સાથે ગરમ સર્વ કરો.']
        }
      },
      2: { // Aloo Gobi
        ingredients: {
          en: ['2 medium Potatoes, cubed', '1 small Cauliflower, florets', '2 tbsp Oil', '1 tsp Cumin seeds', '1 tsp Turmeric powder', '1 tsp Red chili powder', '1 tbsp Coriander powder', 'Fresh coriander for garnish'],
          hi: ['2 मध्यम आलू, कटे हुए', '1 छोटा फूलगोभी, टुकड़े', '2 बड़े चम्मच तेल', '1 छोटा चम्मच जीरा', '1 छोटा चम्मच हल्दी पाउडर', '1 छोटा चम्मच लाल मिर्च पाउडर', '1 बड़ा चम्मच धनिया पाउडर', 'गार्निश के लिए हरा धनिया'],
          gu: ['2 મધ્યમ બટાકા, ટુકડા કરેલા', '1 નાનું ફુલેવર, ટુકડા કરેલા', '2 ચમચી તેલ', '1 ચમચી જીરું', '1 ચમચી હળદર પાવડર', '1 ચમચી લાલ મરચું પાવડર', '1 ચમચી ધાણા પાવડર', 'ગાર્નિશ માટે લીલા ધાણા']
        },
        instructions: {
          en: ['Heat oil and splutter cumin seeds.', 'Add potatoes and cauliflower, sauté for 5 mins.', 'Add spices and salt, cover and cook on low heat until tender.', 'Garnish with coriander and serve with roti.'],
          hi: ['तेल गरम करें और जीरा चटकाएं।', 'आलू और फूलगोभी डालें, 5 मिनट तक भूनें।', 'मसाले और नमक डालें, ढककर धीमी आंच पर नरम होने तक पकाएं।', 'धनिया से सजाएं और रोटी के साथ परोसें।'],
          gu: ['તેલ ગરમ કરો અને જીરું નાખો.', 'બટાકા અને ફુલેવર ઉમેરો, 5 મિનિટ માટે સાંતળો.', 'મસાલા અને મીઠું ઉમેરો, ઢાંકીને ધીમા તાપ પર નરમ થાય ત્યાં સુધી રાંધો.', 'ધાણાથી ગાર્નિશ કરો અને રોટલી સાથે સર્વ કરો.']
        }
      },
      3: { // Palak Paneer
        ingredients: {
          en: ['250g Paneer cubes', '500g Fresh spinach', '2 Onions, finely chopped', '2 Tomatoes, pureed', '1 tbsp Ginger-garlic paste', '1/2 cup Fresh cream', '1 tsp Garam masala', 'Salt to taste'],
          hi: ['250 ग्राम पनीर के टुकड़े', '500 ग्राम ताजा पालक', '2 प्याज, बारीक कटा हुआ', '2 टमाटर, प्यूरी', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', '1/2 कप ताजी क्रीम', '1 छोटा चम्मच गरम मसाला', 'नमक स्वादानुसार'],
          gu: ['250 ગ્રામ પનીરના ટુકડા', '500 ગ્રામ તાજી પાલક', '2 ડુંગળી, ઝીણી સમારેલી', '2 ટામેટા, પ્યુરી', '1 ચમચી આદુ-લસણની પેસ્ટ', '1/2 કપ તાજી ક્રીમ', '1 ચમચી ગરમ મસાલો', 'સ્વાદ મુજબ મીઠું']
        },
        instructions: {
          en: ['Blanch spinach and blend into a smooth paste.', 'Sauté onions, ginger-garlic paste, and tomato puree.', 'Add spinach paste, salt, and spices. Simmer for 5 mins.', 'Add paneer cubes and cream. Serve hot.'],
          hi: ['पालक को उबालें और चिकना पेस्ट बना लें।', 'प्याज, अदरक-लहसुन का पेस्ट और टमाटर की प्यूरी भूनें।', 'पालक का पेस्ट, नमक और मसाले डालें। 5 मिनट तक धीमी आंच पर पकाएं।', 'पनीर के टुकड़े और क्रीम डालें। गरमागरम परोसें।'],
          gu: ['પાલકને બાફીને સ્મૂધ પેસ્ટ બનાવી લો.', 'ડુંગળી, આદુ-લસણની પેસ્ટ અને ટામેટાની પ્યુરી સાંતળો.', 'પાલકની પેસ્ટ, મીઠું અને મસાલા ઉમેરો. 5 મિનિટ માટે ઉકાળો.', 'પનીરના ટુકડા અને ક્રીમ ઉમેરો. ગરમ સર્વ કરો.']
        }
      },
      4: { // Malai Kofta
        ingredients: {
          en: ['200g Paneer, grated', '2 Potatoes, boiled & mashed', '2 tbsp Cornstarch', '1/2 cup Fresh cream', '1/4 cup Cashew paste', '1 tsp Garam masala', '1 tsp Kasuri methi', 'Oil for frying'],
          hi: ['200 ग्राम पनीर, कद्दूकस किया हुआ', '2 आलू, उबले और मसले हुए', '2 बड़े चम्मच कॉर्नस्टार्च', '1/2 कप ताजी क्रीम', '1/4 कप काजू का पेस्ट', '1 छोटा चम्मच गरम मसाला', '1 छोटा चम्मच कसूरी मेथी', 'तलने के लिए तेल'],
          gu: ['200 ગ્રામ પનીર, છીણેલું', '2 બટાકા, બાફેલા અને મેશ કરેલા', '2 ચમચી કોર્નસ્ટાર્ચ', '1/2 કપ તાજી ક્રીમ', '1/4 કપ કાજુની પેસ્ટ', '1 ચમચી ગરમ મસાલો', '1 ચમચી કસૂરી મેથી', 'તળવા માટે તેલ']
        },
        instructions: {
          en: ['Mix paneer, potatoes, and cornstarch. Form balls and deep fry.', 'Sauté onion-tomato-cashew paste until oil separates.', 'Add spices, cream, and water to make a rich gravy.', 'Place fried koftas in the gravy just before serving.'],
          hi: ['पनीर, आलू और कॉर्नस्टार्च मिलाएं। गोले बनाकर डीप फ्राई करें।', 'प्याज-टमाटर-काजू के पेस्ट को तेल अलग होने तक भूनें।', 'मसाले, क्रीम और पानी मिलाकर गाढ़ा ग्रेवी बनाएं।', 'परोसने से ठीक पहले ग्रेवी में तले हुए कोफ्ते डालें।'],
          gu: ['પનીર, બટાકા અને કોર્નસ્ટાર્ચ મિક્સ કરો. ગોળા બનાવીને ડીપ ફ્રાય કરો.', 'ડુંગળી-ટામેટા-કાજુની પેસ્ટને તેલ છૂટું પડે ત્યાં સુધી સાંતળો.', 'મસાલા, ક્રીમ અને પાણી ઉમેરીને રિચ ગ્રેવી બનાવો.', 'પીરસતા પહેલા જ ગ્રેવીમાં તળેલા કોફ્તા ઉમેરો.']
        }
      },
      5: { // Dal Makhani
        ingredients: {
          en: ['1 cup Black Urad dal', '1/4 cup Rajma', '1/4 cup Butter', '1/2 cup Tomato puree', '1 tbsp Ginger-garlic paste', '1/2 cup Fresh cream', '1 tsp Kashmiri chili powder', 'Salt to taste'],
          hi: ['1 कप काली उड़द दाल', '1/4 कप राजमा', '1/4 कप मक्खन', '1/2 कप टमाटर प्यूरी', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', '1/2 कप ताजी क्रीम', '1 छोटा चम्मच कश्मीरी मिर्च पाउडर', 'नमक स्वादानुसार'],
          gu: ['1 કપ કાળી અડદની દાળ', '1/4 કપ રાજમા', '1/4 કપ માખણ', '1/2 કપ ટામેટા પ્યુરી', '1 ચમચી આદુ-લસણની પેસ્ટ', '1/2 કપ તાજી ક્રીમ', '1 ચમચી કાશ્મીરી મરચું પાવડર', 'સ્વાદ મુજબ મીઠું']
        },
        instructions: {
          en: ['Soak dal and rajma overnight. Pressure cook until very soft.', 'Sauté ginger-garlic paste and tomato puree in butter.', 'Add cooked dal and simmer on low heat for 30-40 mins.', 'Finish with cream and more butter. Serve with Naan.'],
          hi: ['दाल और राजमा को रात भर भिगोएँ। बहुत नरम होने तक प्रेशर कुक करें।', 'अदरक-लहसुन का पेस्ट और टमाटर की प्यूरी को मक्खन में भूनें।', 'पकी हुई दाल डालें और 30-40 मिनट तक धीमी आंच पर पकाएं।', 'क्रीम और अधिक मक्खन के साथ समाप्त करें। नान के साथ परोसें।'],
          gu: ['દાળ અને રાજમાને રાતભર પલાળી રાખો. ખૂબ નરમ થાય ત્યાં સુધી પ્રેશર કુક કરો.', 'આદુ-લસણની પેસ્ટ અને ટામેટા પ્યુરીને માખણમાં સાંતળો.', 'રાંધેલી દાળ ઉમેરો અને 30-40 મિનિટ માટે ધીમા તાપ પર ઉકાળો.', 'ક્રીમ અને વધુ માખણ ઉમેરો. નાન સાથે સર્વ કરો.']
        }
      },
      6: { // Vegetable Biryani
        ingredients: {
          en: ['2 cups Basmati rice', '2 cups Mixed chopped vegetables', '1 cup Yogurt', '1/2 cup Fried onions', '1/4 cup Ghee', '2 tbsp Biryani masala', 'Saffron milk', 'Fresh Mint & Coriander'],
          hi: ['2 कप बासमती चावल', '2 कप मिश्रित कटी हुई सब्जियां', '1 कप दही', '1/2 कप तले हुए प्याज', '1/4 कप घी', '2 बड़े चम्मच बिरयानी मसाला', 'केसर वाला दूध', 'ताजा पुदीना और धनिया'],
          gu: ['2 કપ બાસમતી ચોખા', '2 કપ મિશ્ર સમારેલા શાકભાજી', '1 કપ દહીં', '1/2 કપ તળેલી ડુંગળી', '1/4 કપ ઘી', '2 ચમચી બિરયાની મસાલો', 'કેસરવાળું દૂધ', 'તાજા ફુદીનો અને ધાણા']
        },
        instructions: {
          en: ['Par-cook rice with whole spices.', 'Cook vegetables with yogurt and biryani masala.', 'Layer rice and vegetables in a pot. Add saffron and onions.', 'Seal and cook on low heat for 20 mins.'],
          hi: ['चावल को साबुत मसालों के साथ आधा पकाएं।', 'सब्जियों को दही और बिरयानी मसाला के साथ पकाएं।', 'एक बर्तन में चावल और सब्जियों की परत लगाएं। केसर और प्याज डालें।', 'सील करें और 20 मिनट तक धीमी आंच पर पकाएं।'],
          gu: ['આખા મસાલા સાથે ચોખાને અડધા રાંધો.', 'દહીં અને બિરયાની મસાલા સાથે શાકભાજી રાંધો.', 'એક વાસણમાં ચોખા અને શાકભાજીના લેયર બનાવો. કેસર અને ડુંગળી ઉમેરો.', 'સીલ કરો અને 20 મિનિટ માટે ધીમા તાપ પર રાંધો.']
        }
      },
      7: { // Chole Bhature
        ingredients: {
          en: ['2 cups Chickpeas, soaked', '2 cups All-purpose flour', '1/2 cup Yogurt', '2 Onions, chopped', '2 Tomatoes, pureed', '2 tbsp Chana masala', 'Oil for frying', '1 tsp Baking powder'],
          hi: ['2 कप छोले, भिगोए हुए', '2 कप मैदा', '1/2 कप दही', '2 प्याज, कटे हुए', '2 टमाटर, प्यूरी', '2 बड़े चम्मच चना मसाला', 'तलने के लिए तेल', '1 छोटा चम्मच बेकिंग पाउडर'],
          gu: ['2 કપ ચણા, પલાળેલા', '2 કપ મેંદો', '1/2 કપ દહીં', '2 ડુંગળી, સમારેલી', '2 ટામેટા, પ્યુરી', '2 ચમચી ચણા મસાલો', 'તળવા માટે તેલ', '1 ચમચી બેકિંગ પાવડર']
        },
        instructions: {
          en: ['Knead flour with yogurt and baking powder. Let rest for 2 hours.', 'Cook chickpeas with onion, tomato, and spices until tender.', 'Roll dough and deep fry to make puffed bhature.', 'Serve hot with chole, pickles, and onions.'],
          hi: ['दही और बेकिंग पाउडर के साथ मैदा गूंथ लें। 2 घंटे तक आराम करने दें।', 'छोले को प्याज, टमाटर और मसालों के साथ नरम होने तक पकाएं।', 'आटा बेलें और फूले हुए भटूरे बनाने के लिए डीप फ्राई करें।', 'छोले, अचार और प्याज के साथ गरमागरम परोसें।'],
          gu: ['દહીં અને બેકિંગ પાવડર સાથે મેંદો બાંધો. 2 કલાક માટે રહેવા દો.', 'ચણાને ડુંગળી, ટામેટા અને મસાલા સાથે નરમ થાય ત્યાં સુધી રાંધો.', 'લોટ વણો અને ફૂલેલા ભટુરે બનાવવા માટે ડીપ ફ્રાય કરો.', 'ચણા, અથાણું અને ડુંગળી સાથે ગરમ સર્વ કરો.']
        }
      },
      8: { // Bhindi Masala
        ingredients: {
          en: ['500g Okra, sliced', '2 Onions, sliced', '1 tsp Cumin seeds', '1 tsp Turmeric', '1 tsp Amchur powder', '1 tsp Red chili powder', '2 tbsp Oil', 'Salt to taste'],
          hi: ['500 ग्राम भिंडी, कटी हुई', '2 प्याज, कटे हुए', '1 छोटा चम्मच जीरा', '1 छोटा चम्मच हल्दी', '1 छोटा चम्मच अमचूर पाउडर', '1 छोटा चम्मच लाल मिर्च पाउडर', '2 बड़े चम्मच तेल', 'नमक स्वादानुसार'],
          gu: ['500 ગ્રામ ભીંડા, સમારેલા', '2 ડુંગળી, સમારેલી', '1 ચમચી જીરું', '1 ચમચી હળદર', '1 ચમચી આમચૂર પાવડર', '1 ચમચી લાલ મરચું પાવડર', '2 ચમચી તેલ', 'સ્વાદ મુજબ મીઠું']
        },
        instructions: {
          en: ['Sauté okra in 1 tbsp oil until sticky no more. Set aside.', 'Sauté cumin and onions in remaining oil.', 'Add spices, salt, and fried okra. Mix well.', 'Cook on low heat for 10 mins and serve.'],
          hi: ['भिंडी को 1 बड़े चम्मच तेल में चिपचिपाहट खत्म होने तक भूनें। एक तरफ रख दें।', 'बचे हुए तेल में जीरा और प्याज भूनें।', 'मसाले, नमक और तली हुई भिंडी डालें। अच्छी तरह मिलाएं।', 'धीमी आंच पर 10 मिनट तक पकाएं और परोसें।'],
          gu: ['ભીંડાને 1 ચમચી તેલમાં ચીકાશ દૂર થાય ત્યાં સુધી સાંતળો. બાજુ પર રાખો.', 'બાકીના તેલમાં જીરું અને ડુંગળી સાંતળો.', 'મસાલા, મીઠું અને તળેલા ભીંડા ઉમેરો. બરાબર મિક્સ કરો.', '10 મિનિટ માટે ધીમા તાપ પર રાંધો અને સર્વ કરો.']
        }
      },
      9: { // Baingan Bharta
        ingredients: {
          en: ['1 Large Eggplant', '2 Onions, finely chopped', '2 Tomatoes, chopped', '1 tbsp Ginger-garlic paste', '1 tsp Cumin seeds', '1 tsp Red chili powder', 'Fresh coriander', '2 tbsp Oil'],
          hi: ['1 बड़ा बैंगन', '2 प्याज, बारीक कटे हुए', '2 टमाटर, कटे हुए', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', '1 छोटा चम्मच जीरा', '1 छोटा चम्मच लाल मिर्च पाउडर', 'ताजा धनिया', '2 बड़े चम्मच तेल'],
          gu: ['1 મોટું રીંગણ', '2 ડુંગળી, ઝીણી સમારેલી', '2 ટામેટા, સમારેલા', '1 ચમચી આદુ-લસણની પેસ્ટ', '1 ચમચી જીરું', '1 ચમચી લાલ મરચું પાવડર', 'તાજા ધાણા', '2 ચમચી તેલ']
        },
        instructions: {
          en: ['Roast eggplant on open flame until skin is charred.', 'Peel the skin and mash the pulp.', 'Sauté onions, ginger-garlic, and tomatoes with spices.', 'Mix in mashed eggplant and cook for 10 mins.'],
          hi: ['बैंगन को खुली आंच पर छिलका जलने तक भूनें।', 'छिलका उतार लें और गूदे को मैश कर लें।', 'प्याज, अदरक-लहसुन और टमाटर को मसालों के साथ भूनें।', 'मैश किया हुआ बैंगन मिलाएं और 10 मिनट तक पकाएं।'],
          gu: ['રીંગણને ખુલ્લી આંચ પર ચામડી બળી જાય ત્યાં સુધી શેકો.', 'ચામડી ઉતારી લો અને માવો મેશ કરી લો.', 'ડુંગળી, આદુ-લસણ અને ટામેટાને મસાલા સાથે સાંતળો.', 'મેશ કરેલું રીંગણ મિક્સ કરો અને 10 મિનિટ માટે રાંધો.']
        }
      },
      10: { // Kadhai Paneer
        ingredients: {
          en: ['300g Paneer cubes', '1 capsicum, cubed', '1 onion, cubed', '2 tomatoes, pureed', '2 tbsp Kadhai masala', '1 tbsp Ginger-garlic paste', '1/2 cup Fresh cream', 'Fresh coriander'],
          hi: ['300 ग्राम पनीर के टुकड़े', '1 शिमला मिर्च, कटी हुई', '1 प्याज, कटा हुआ', '2 टमाटर, प्यूरी', '2 बड़े चम्मच कढ़ाई मसाला', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', '1/2 कप ताजी क्रीम', 'ताजा धनिया'],
          gu: ['300 ગ્રામ પનીરના ટુકડા', '1 કેપ્સિકમ, ટુકડા કરેલા', '1 ડુંગળી, ટુકડા કરેલી', '2 ટામેટા, પ્યુરી', '2 ચમચી કઢાઈ મસાલો', '1 ચમચી આદુ-લસણની પેસ્ટ', '1/2 કપ તાજી ક્રીમ', 'તાજા ધાણા']
        },
        instructions: {
          en: ['Sauté onion and capsicum cubes for 2 mins. Set aside.', 'Prepare gravy with tomato puree, ginger-garlic paste, and spices.', 'Add kadhai masala and paneer cubes.', 'Mix in sautéed veggies and cream. Serve hot.'],
          hi: ['प्याज और शिमला मिर्च के टुकड़ों को 2 मिनट तक भूनें। एक तरफ रख दें।', 'टमाटर की प्यूरी, अदरक-लहसुन का पेस्ट और मसालों के साथ ग्रेवी तैयार करें।', 'कढ़ाई मसाला और पनीर के टुकड़े डालें।', 'भुनी हुई सब्जियां और क्रीम मिलाएं। गरમાगरम परोसें।'],
          gu: ['ડુંગળી અને કેપ્સિકમના ટુકડાને 2 મિનિટ માટે સાંતળો. બાજુ પર રાખો.', 'ટામેટા પ્યુરી, આદુ-લસણની પેસ્ટ અને મસાલા સાથે ગ્રેવી તૈયાર કરો.', 'કઢાઈ મસાલો અને પનીરના ટુકડા ઉમેરો.', 'સાંતળેલા શાકભાજી અને ક્રીમ મિક્સ કરો. ગરમ સર્વ કરો.']
        }
      },
      11: { // Chicken Biryani
        ingredients: {
          en: ['500g Basmati rice', '750g Chicken pieces', '1 cup Curd', '3 Large onions, sliced & fried', '2 tbsp Biryani masala', '1 tsp Saffron soaked in milk', 'Fresh Mint & Coriander', 'Whole spices (Bay leaf, Cloves, Cardamom)'],
          hi: ['500 ग्राम बासमती चावल', '750 ग्राम चिकन के टुकड़े', '1 कप दही', '3 बड़े प्याज, कटे और तले हुए', '2 बड़े चम्मच बिरयानी मसाला', '1 छोटा चम्मच केसर दूध में भिगोया हुआ', 'ताजा पुदीना और धनिया', 'साबुत मसाले (तेजपत्ता, लौंग, इलायची)'],
          gu: ['500 ગ્રામ બાસમતી ચોખા', '750 ગ્રામ ચિકનના ટુકડા', '1 કપ દહીં', '3 મોટી ડુંગળી, સમારેલી અને તળેલી', '2 ચમચી બિરયાની મસાલો', '1 ચમચી કેસર દૂધમાં પલાળેલું', 'તાજા ફુદીનો અને ધાણા', 'આખા મસાલા (તજ, લવિંગ, એલચી)']
        },
        instructions: {
          en: ['Marinate chicken with curd and spices for 2 hours.', 'Par-cook rice with whole spices until 70% done.', 'Layer chicken and rice in a heavy pot, add fried onions and saffron.', 'Seal and cook on low heat (Dum) for 20-30 mins.'],
          hi: ['चिकन को दही और मसालों के साथ 2 घंटे के लिए मैरीनेट करें।', 'चावल को साबुत मसालों के साथ 70% पकने तक पकाएं।', 'एक भारी बर्तन में चिकन और चावल की परत लगाएं, तले हुए प्याज और केसर डालें।', 'सील करें और 20-30 मिनट तक धीमी आंच (दम) पर पकाएं।'],
          gu: ['ચિકનને દહીં અને મસાલા સાથે 2 કલાક માટે મેરીનેટ કરો.', 'આખા મસાલા સાથે ચોખાને 70% સુધી રાંધો.', 'એક ભારે વાસણમાં ચિકન અને ચોખાના લેયર બનાવો, તળેલી ડુંગળી અને કેસર ઉમેરો.', 'સીલ કરો અને 20-30 મિનિટ માટે ધીમા તાપ પર (દમ) રાંધો.']
        }
      },
      12: { // Mutton Curry
        ingredients: {
          en: ['500g Mutton', '3 Onions, sliced', '2 Tomatoes, chopped', '1 tbsp Ginger-garlic paste', '2 tsp Red chili powder', '1 tsp Garam masala', 'Whole spices', '1/2 cup Curd'],
          hi: ['500 ग्राम मटन', '3 प्याज, कटे हुए', '2 टमाटर, कटे हुए', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', '2 छोटे चम्मच लाल मिर्च पाउडर', '1 छोटा चम्मच गरम मसाला', 'साबुत मसाले', '1/2 कप दही'],
          gu: ['500 ગ્રામ મટન', '3 ડુંગળી, સમારેલી', '2 ટામેટા, સમારેલા', '1 ચમચી આદુ-લસણની પેસ્ટ', '2 ચમચી લાલ મરચું પાવડર', '1 ચમચી ગરમ મસાલો', 'આખા મસાલા', '1/2 કપ દહીં']
        },
        instructions: {
          en: ['Pressure cook mutton with ginger-garlic paste and salt.', 'Sauté onions and tomatoes with spices.', 'Mix in cooked mutton and curd.', 'Simmer until gravy is thick and meat is tender.'],
          hi: ['मटन को अदरक-लहसुन के पेस्ट और नमक के साथ प्रेशर कुक करें।', 'प्याज और टमाटर को मसालों के साथ भूनें।', 'पका हुआ मटन और दही मिलाएं।', 'ग्रेवी गाढ़ी होने और मांस नरम होने तक धीमी आंच पर पकाएं।'],
          gu: ['મટનને આદુ-લસણની પેસ્ટ અને મીઠું સાથે પ્રેશર કુક કરો.', 'ડુંગળી અને ટામેટાને મસાલા સાથે સાંતળો.', 'રાંધેલું મટન અને દહીં મિક્સ કરો.', 'ગ્રેવી ઘટ્ટ થાય અને માંસ નરમ થાય ત્યાં સુધી ઉકાળો.']
        }
      },
      13: { // Butter Chicken
        ingredients: {
          en: ['500g Chicken (boneless)', '2 cups Tomato puree', '1/2 cup Butter', '1/2 cup Fresh cream', '1 tbsp Ginger-garlic paste', '1 tsp Kasuri methi', '1 tsp Honey', 'Garam masala & Chili powder'],
          hi: ['500 ग्राम चिकन (हड्डी रहित)', '2 कप टमाटर प्यूरी', '1/2 कप मक्खन', '1/2 कप ताजी क्रीम', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', '1 छोटा चम्मच कसूरी मेथी', '1 छोटा चम्मच शहद', 'गरम मसाला और मिर्च पाउडर'],
          gu: ['500 ગ્રામ ચિકન (બોનલેસ)', '2 કપ ટામેટા પ્યુરી', '1/2 કપ માખણ', '1/2 કપ તાજી ક્રીમ', '1 ચમચી આદુ-લસણની પેસ્ટ', '1 ચમચી કસૂરી મેથી', '1 ચમચી મધ', 'ગરમ મસાલો અને મરચું પાવડર']
        },
        instructions: {
          en: ['Grill or pan-fry marinated chicken until cooked.', 'Simmer tomato puree with butter and ginger-garlic paste.', 'Add cream, kasuri methi, honey, and chicken.', 'Cook for 5-10 mins until the sauce thickens.'],
          hi: ['मैरीनेट किए हुए चिकन को पकने तक ग्रिल या पैन-फ्राई करें।', 'टमाटर की प्यूरी को मक्खन और अदरक-लहसुन के पेस्ट के साथ धीमी आंच पर पकाएं।', 'क्रीम, कसूरी मेथी, शहद और चिकन डालें।', 'सॉस गाढ़ा होने तक 5-10 मिनट तक पकाएं।'],
          gu: ['મેરીનેટ કરેલા ચિકનને રાંધવામાં આવે ત્યાં સુધી ગ્રીલ અથવા પેન-ફ્રાય કરો.', 'ટામેટા પ્યુરીને માખણ અને આદુ-લસણની પેસ્ટ સાથે ઉકાળો.', 'ક્રીમ, કસૂરી મેથી, મધ અને ચિકન ઉમેરો.', 'સોસ ઘટ્ટ થાય ત્યાં સુધી 5-10 મિનિટ માટે રાંધો.']
        }
      },
      14: { // Fish Tikka
        ingredients: {
          en: ['500g Fish cubes', '1/2 cup Yogurt', '1 tbsp Lemon juice', '1 tsp Ajwain', '1 tsp Kashmiri chili powder', '1 tsp Ginger-garlic paste', '2 tbsp Mustard oil', 'Salt to taste'],
          hi: ['500 ग्राम मछली के टुकड़े', '1/2 कप दही', '1 बड़ा चम्मच नींबू का रस', '1 छोटा चम्मच अजवाइन', '1 छोटा चम्मच कश्मीरी मिर्च पाउडर', '1 छोटा चम्मच अदरक-लहसुन का पेस्ट', '2 बड़े चम्मच सरसों का तेल', 'नमक स्वादानुसार'],
          gu: ['500 ગ્રામ માછલીના ટુકડા', '1/2 કપ દહીં', '1 ચમચી લીંબુનો રસ', '1 ચમચી અજમો', '1 ચમચી કાશ્મીરી મરચું પાવડર', '1 ચમચી આદુ-લસણની પેસ્ટ', '2 ચમચી સરસવનું તેલ', 'સ્વાદ મુજબ મીઠું']
        },
        instructions: {
          en: ['Marinate fish with yogurt, lemon juice, and spices for 30 mins.', 'Preheat oven to 200°C.', 'Skewer fish and grill for 12-15 mins.', 'Brush with oil halfway and serve hot.'],
          hi: ['मछली को दही, नींबू के रस और मसालों के साथ 30 मिनट तक मैरीनेट करें।', 'ओवन को 200°C पर प्रीहीट करें।', 'मछली को सींक में लगाकर 12-15 मिनट तक ग्रिल करें।', 'आधे समय बाद तेल लगाएं और गरमागरम परोसें।'],
          gu: ['માછલીને દહીં, લીંબુનો રસ અને મસાલા સાથે 30 મિનિટ માટે મેરીનેટ કરો.', 'ઓવનને 200°C પર પ્રીહીટ કરો.', 'માછલીને સ્કીવરમાં ભરાવીને 12-15 મિનિટ માટે ગ્રીલ કરો.', 'અડધેથી તેલ લગાવો અને ગરમ સર્વ કરો.']
        }
      },
      15: { // Prawn Masala
        ingredients: {
          en: ['500g Prawns, cleaned', '2 Onions, finely chopped', '2 Tomatoes, pureed', '1 tsp Turmeric', '2 tsp Chili powder', '1/2 cup Coconut milk', 'Curry leaves', 'Oil'],
          hi: ['500 ग्राम झींगे, साफ किए हुए', '2 प्याज, बारीक कटे हुए', '2 टमाटर, प्यूरी', '1 छोटा चम्मच हल्दी', '2 छोटे चम्मच मिर्च पाउडर', '1/2 कप नारियल का दूध', 'करी पत्ता', 'तेल'],
          gu: ['500 ગ્રામ ઝીંગા, સાફ કરેલા', '2 ડુંગળી, ઝીણી સમારેલી', '2 ટામેટા, પ્યુરી', '1 ચમચી હળદર', '2 ચમચી મરચું પાવડર', '1/2 કપ નાળિયેરનું દૂધ', 'મીઠો લીમડો', 'તેલ']
        },
        instructions: {
          en: ['Sauté onions and curry leaves.', 'Add tomato puree and spices, cook until oil separates.', 'Add prawns and coconut milk.', 'Simmer for 5 mins until prawns are cooked. Garnish with coriander.'],
          hi: ['प्याज और करी पत्ता भूनें।', 'टमाटर की प्यूरी और मसाले डालें, तेल अलग होने तक पकाएं।', 'झींगे और नारियल का दूध डालें।', 'झींगे पकने तक 5 मिनट तक धीमी आंच पर पकाएं। धनिये से सजाएं।'],
          gu: ['ડુંગળી અને મીઠો લીમડો સાંતળો.', 'ટામેટા પ્યુરી અને મસાલા ઉમેરો, તેલ છૂટું પડે ત્યાં સુધી રાંધો.', 'ઝીંગા અને નાળિયેરનું દૂધ ઉમેરો.', 'ઝીંગા રંધાય ત્યાં સુધી 5 મિનિટ માટે ઉકાળો. ધાણાથી ગાર્નિશ કરો.']
        }
      },
      16: { // Chicken Korma
        ingredients: {
          en: ['500g Chicken', '1/2 cup Fried onion paste', '1/2 cup Cashew-almond paste', '1/2 cup Yogurt', '1 tsp Garam masala', '1 tsp Kashmiri chili powder', 'Saffron strands', '1 tbsp Ghee'],
          hi: ['500 ग्राम चिकन', '1/2 कप तली हुई प्याज का पेस्ट', '1/2 कप काजू-बादाम का पेस्ट', '1/2 कप दही', '1 छोटा चम्मच गरम मसाला', '1 छोटा चम्मच कश्मीरी मिर्च पाउडर', 'केसर के रेशे', '1 बड़ा चम्मच घी'],
          gu: ['500 ગ્રામ ચિકન', '1/2 કપ તળેલી ડુંગળીની પેસ્ટ', '1/2 કપ કાજુ-બદામની પેસ્ટ', '1/2 કપ દહીં', '1 ચમચી ગરમ મસાલો', '1 ચમચી કાશ્મીરી મરચું પાવડર', 'કેસરના તાંતણા', '1 ચમચી ઘી']
        },
        instructions: {
          en: ['Marinate chicken with yogurt and spices.', 'Sauté whole spices in ghee.', 'Add chicken and cook until half done.', 'Mix in onion and nut paste. Simmer until creamy and tender.'],
          hi: ['चिकन को दही और मसालों के साथ मैरीनेट करें।', 'घी में साबुत मसाले भूनें।', 'चिकन डालें और आधा पकने तक पकाएं।', 'प्याज और मेवे का पेस्ट मिलाएं। क्रीमी और नरम होने तक धीमी आंच पर पकाएं।'],
          gu: ['ચિકનને દહીં અને મસાલા સાથે મેરીનેટ કરો.', 'ઘીમાં આખા મસાલા સાંતળો.', 'ચિકન ઉમેરો અને અડધું રંધાય ત્યાં સુધી રાંધો.', 'ડુંગળી અને નટ્સની પેસ્ટ મિક્સ કરો. ક્રીમી અને નરમ થાય ત્યાં સુધી ઉકાળો.']
        }
      },
      17: { // Mutton Rogan Josh
        ingredients: {
          en: ['500g Mutton', '1/2 cup Mustard oil', '2 tsp Kashmiri red chili powder', '1 tsp Fennel powder', '1 tsp Ginger powder', '1/2 cup Yogurt', 'Whole spices', 'Saffron'],
          hi: ['500 ग्राम मटन', '1/2 कप सरसों का तेल', '2 छोटे चम्मच कश्मीरी लाल मिर्च पाउडर', '1 छोटा चम्मच सौंफ पाउडर', '1 छोटा चम्मच सोंठ', '1/2 कप दही', 'साबुत मसाले', 'केसर'],
          gu: ['500 ગ્રામ મટન', '1/2 કપ સરસવનું તેલ', '2 ચમચી કાશ્મીરી લાલ મરચું પાવડર', '1 ચમચી વરિયાળી પાવડર', '1 ચમચી સૂંઠ પાવડર', '1/2 કપ દહીં', 'આખા મસાલા', 'કેસર']
        },
        instructions: {
          en: ['Heat mustard oil to smoking point. Cool slightly.', 'Sauté whole spices and mutton until browned.', 'Mix red chili powder in water and add. Then add yogurt.', 'Add fennel and ginger powder. Slow cook until meat is very tender.'],
          hi: ['सरसों के तेल को धुआं निकलने तक गर्म करें। थोड़ा ठंडा करें।', 'साबुत मसाले और मटन को भूरा होने तक भूनें।', 'लाल मिर्च पाउडर को पानी में मिलाकर डालें। फिर दही डालें।', 'सौंफ और सोंठ डालें। मांस बहुत नरम होने तक धीमी आंच पर पकाएं।'],
          gu: ['સરસવના તેલને ધુમાડો નીકળે ત્યાં સુધી ગરમ કરો. થોડું ઠંડુ કરો.', 'આખા મસાલા અને મટનને બ્રાઉન થાય ત્યાં સુધી સાંતળો.', 'લાલ મરચું પાવડર પાણીમાં મિક્સ કરીને ઉમેરો. પછી દહીં ઉમેરો.', 'વરિયાળી અને સૂંઠ પાવડર ઉમેરો. માંસ ખૂબ નરમ થાય ત્યાં સુધી ધીમા તાપ પર રાંધો.']
        }
      },
      18: { // Tandoori Chicken
        ingredients: {
          en: ['2 Chicken leg quarters', '1/2 cup Hung curd', '1 tbsp Ginger-garlic paste', '2 tsp Kashmiri chili powder', '1 tsp Garam masala', '1 tbsp Lemon juice', '1 tbsp Mustard oil', 'Salt'],
          hi: ['2 चिकन लेग क्वार्टर', '1/2 कप गाढ़ा दही', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', '2 छोटे चम्मच कश्मीरी मिर्च पाउडर', '1 छोटा चम्मच गरम मसाला', '1 बड़ा चम्मच नींबू का रस', '1 बड़ा चम्मच सरसों का तेल', 'नमक'],
          gu: ['2 ચિકન લેગ ક્વાર્ટર', '1/2 કપ બાંધેલું દહીં', '1 ચમચી આદુ-લસણની પેસ્ટ', '2 ચમચી કાશ્મીરી મરચું પાવડર', '1 ચમચી ગરમ મસાલો', '1 ચમચી લીંબુનો રસ', '1 ચમચી સરસવનું તેલ', 'મીઠું']
        },
        instructions: {
          en: ['Make deep slits in chicken. Apply salt and lemon juice.', 'Marinate with yogurt, spices, and oil for 6-8 hours.', 'Grill or air-fry at 200°C for 20-25 mins.', 'Baste with butter and serve with mint chutney.'],
          hi: ['चिकन में गहरे कट लगाएं। नमक और नींबू का रस लगाएं।', 'दही, मसाले और तेल के साथ 6-8 घंटे तक मैरीनेट करें।', '200°C पर 20-25 मिनट तक ग्रिल या एयर-फ्राई करें।', 'मक्खन लगाएं और पुदीने की चटनी के साथ परोसें।'],
          gu: ['ચિકનમાં ઊંડા ચીરા પાડો. મીઠું અને લીંબુનો રસ લગાવો.', 'દહીં, મસાલા અને તેલ સાથે 6-8 કલાક માટે મેરીનેટ કરો.', '200°C પર 20-25 મિનિટ માટે ગ્રીલ અથવા એર-ફ્રાય કરો.', 'માખણ લગાવો અને ફુદીનાની ચટણી સાથે સર્વ કરો.']
        }
      },
      19: { // Egg Curry
        ingredients: {
          en: ['4 Hard-boiled eggs', '2 Onions, finely chopped', '2 Tomatoes, chopped', '1 tsp Ginger-garlic paste', '1 tsp Turmeric', '1 tsp Garam masala', 'Fresh coriander', 'Oil'],
          hi: ['4 उबले हुए अंडे', '2 प्याज, बारीक कटे हुए', '2 टमाटर, कटे हुए', '1 छोटा चम्मच अदरक-लहसुन का पेस्ट', '1 छोटा चम्मच हल्दी', '1 छोटा चम्मच गरम मसाला', 'ताजा धनिया', 'तेल'],
          gu: ['4 બાફેલા ઈંડા', '2 ડુંગળી, ઝીણી સમારેલી', '2 ટામેટા, સમારેલા', '1 ચમચી આદુ-લસણની પેસ્ટ', '1 ચમચી હળદર', '1 ચમચી ગરમ મસાલો', 'તાજા ધાણા', 'તેલ']
        },
        instructions: {
          en: ['Prick eggs and shallow fry until golden. Set aside.', 'Sauté onions and tomatoes with ginger-garlic paste and spices.', 'Add water to make gravy and simmer.', 'Gently add eggs and cook for 5 mins. Garnish with coriander.'],
          hi: ['अंडों में छेद करें और सुनहरा होने तक हल्का तलें। एक तरफ रख दें।', 'अदरक-लहसुन के पेस्ट और मसालों के साथ प्याज और टमाटर भूनें।', 'ग्रेवी बनाने के लिए पानी डालें और धीमी आंच पर पकाएं।', 'अंडे धीरे से डालें और 5 मिनट तक पकाएं। धनिये से सजाएं।'],
          gu: ['ઈંડામાં કાણા પાડો અને ગોલ્ડન થાય ત્યાં સુધી સાંતળો. બાજુ પર રાખો.', 'આદુ-લસણની પેસ્ટ અને મસાલા સાથે ડુંગળી અને ટામેટા સાંતળો.', 'ગ્રેવી બનાવવા માટે પાણી ઉમેરો અને ઉકાળો.', 'ધીમેથી ઈંડા ઉમેરો અને 5 મિનિટ માટે રાંધો. ધાણાથી ગાર્નિશ કરો.']
        }
      },
      20: { // Chicken 65
        ingredients: {
          en: ['500g Boneless chicken', '1/2 cup Yogurt', '2 tbsp Rice flour', '1 tbsp Ginger-garlic paste', 'Curry leaves', '6 Green chilies', 'Red chili powder', 'Oil for frying'],
          hi: ['500 ग्राम बोनलेस चिकन', '1/2 कप दही', '2 बड़े चम्मच चावल का आटा', '1 बड़ा चम्मच अदरक-लहसुन का पेस्ट', 'करी पत्ता', '6 हरी मिर्च', 'लाल मिर्च पाउडर', 'तलने के लिए तेल'],
          gu: ['500 ગ્રામ બોનલેસ ચિકન', '1/2 કપ દહીં', '2 ચમચી ચોખાનો લોટ', '1 ચમચી આદુ-લસણની પેસ્ટ', 'મીઠો લીમડો', '6 લીલા મરચાં', 'લાલ મરચું પાવડર', 'તળવા માટે તેલ']
        },
        instructions: {
          en: ['Marinate chicken with yogurt, rice flour, and spices for 1 hour.', 'Deep fry chicken bites until crispy and golden.', 'Temper oil with curry leaves, garlic, and green chilies.', 'Toss fried chicken in the tempering. Serve hot.'],
          hi: ['चिकन को दही, चावल के आटे और मसालों के साथ 1 घंटे तक मैरीनेट करें।', 'चिकन के टुकड़ों को कुरकुरा और सुनहरा होने तक डीप फ्राई करें।', 'करी पत्ता, लहसुन और हरी मिर्च के साथ तेल का तड़का लगाएं।', 'तले हुए चिकन को तड़के में मिलाएं। गरमागरम परोसें।'],
          gu: ['ચિકનને દહીં, ચોખાનો લોટ અને મસાલા સાથે 1 કલાક માટે મેરીનેટ કરો.', 'ચિકન બાઈટ્સને ક્રિસ્પી અને ગોલ્ડન થાય ત્યાં સુધી ડીપ ફ્રાય કરો.', 'મીઠો લીમડો, લસણ અને લીલા મરચાંથી વઘાર કરો.', 'તળેલા ચિકનને વઘારમાં મિક્સ કરો. ગરમ સર્વ કરો.']
        }
      },
      21: { // Vegan Salad
        ingredients: {
          en: ['2 cups Mixed greens', '1 cup Cherry tomatoes', '1 Cucumber, sliced', '1/2 cup Chickpeas', '2 tbsp Olive oil', '1 tbsp Lemon juice', 'Salt & Pepper', '1/4 cup Walnuts'],
          hi: ['2 कप मिश्रित साग', '1 कप चेरी टमाटर', '1 खीरा, कटा हुआ', '1/2 कप छोले', '2 बड़े चम्मच जैतून का तेल', '1 बड़ा चम्मच नींबू का रस', 'नमक और काली मिर्च', '1/4 कप अखरोट'],
          gu: ['2 કપ મિશ્ર પાંદડાવાળા શાકભાજી', '1 કપ ચેરી ટામેટા', '1 કાકડી, સમારેલી', '1/2 કપ ચણા', '2 ચમચી ઓલિવ તેલ', '1 ચમચી લીંબુનો રસ', 'મીઠું અને મરી', '1/4 કપ અખરોટ']
        },
        instructions: {
          en: ['Wash and dry all vegetables.', 'Combine greens, tomatoes, cucumber, and chickpeas in a bowl.', 'Whisk oil, lemon juice, salt, and pepper.', 'Drizzle over salad and top with walnuts.'],
          hi: ['सभी सब्जियों को धोकर सुखा लें।', 'एक कटोरे में साग, टमाटर, खीरा और छोले मिलाएं।', 'तेल, नींबू का रस, नमक और काली मिर्च मिलाएं।', 'सलाद पर डालें और ऊपर से अखरोट डालें।'],
          gu: ['બધી શાકભાજી ધોઈને સૂકવી લો.', 'એક બાઉલમાં પાંદડા, ટામેટા, કાકડી અને ચણા મિક્સ કરો.', 'તેલ, લીંબુનો રસ, મીઠું અને મરી મિક્સ કરો.', 'સલાડ પર ડ્રેસિંગ નાખો અને ઉપર અખરોટ ઉમેરો.']
        }
      },
      22: { // Tofu Stir Fry
        ingredients: {
          en: ['250g Firm Tofu, cubed', '2 cups Broccoli & Bell peppers', '2 tbsp Soy sauce', '1 tbsp Maple syrup', '1 tsp Sesame oil', '2 tbsp Cornstarch', 'Ginger & Garlic, minced', 'Oil'],
          hi: ['250 ग्राम सख्त टोफू, कटा हुआ', '2 कप ब्रोकली और शिमला मिर्च', '2 बड़े चम्मच सोया सॉस', '1 बड़ा चम्मच मेपल सिरप', '1 छोटा चम्मच तिल का तेल', '2 बड़े चम्मच कॉर्नस्टार्च', 'अदरक और लहसुन, बारीक कटा हुआ', 'तेल'],
          gu: ['250 ગ્રામ ફર્મ ટોફુ, ટુકડા કરેલા', '2 કપ બ્રોકોલી અને કેપ્સિકમ', '2 ચમચી સોયા સોસ', '1 ચમચી મેપલ સીરપ', '1 ચમચી તલનું તેલ', '2 ચમચી કોર્નસ્ટાર્ચ', 'આદુ અને લસણ, છીણેલું', 'તેલ']
        },
        instructions: {
          en: ['Coat tofu with cornstarch and pan-fry until golden.', 'Sauté ginger, garlic, and veggies for 3 mins.', 'Mix soy sauce, maple syrup, and sesame oil.', 'Add tofu and sauce to the pan, cook until thickened.'],
          hi: ['टोफू को कॉर्नस्टार्च से लपेटें और सुनहरा होने तक पैन-फ्राई करें।', 'अदरक, लहसुन और सब्जियों को 3 मिनट तक भूनें।', 'सोया सॉस, मेपल सिरप और तिल का तेल मिलाएं।', 'पैन में टोफू और सॉस डालें, गाढ़ा होने तक पकाएं।'],
          gu: ['ટોફુને કોર્નસ્ટાર્ચથી કોટ કરો અને ગોલ્ડન થાય ત્યાં સુધી પેન-ફ્રાય કરો.', 'આદુ, લસણ અને શાકભાજીને 3 મિનિટ માટે સાંતળો.', 'સોયા સોસ, મેપલ સીરપ અને તલનું તેલ મિક્સ કરો.', 'પેનમાં ટોફુ અને સોસ ઉમેરો, ઘટ્ટ થાય ત્યાં સુધી રાંધો.']
        }
      },
      23: { // Vegan Buddha Bowl
        ingredients: {
          en: ['1 cup Quinoa, cooked', '1/2 cup Chickpeas, roasted', '1/2 Avocado, sliced', '1/2 cup Sweet potato, roasted', '2 tbsp Tahini', '1 tbsp Lemon juice', 'Fresh spinach', 'Seeds (Sesame/Hemp)'],
          hi: ['1 कप क्विनोआ, पका हुआ', '1/2 कप छोले, भुने हुए', '1/2 एवोकैडो, कटा हुआ', '1/2 कप शकरकंद, भुना हुआ', '2 बड़े चम्मच ताहिनी', '1 बड़ा चम्मच नींबू का रस', 'ताजा पालक', 'बीज (तिल/भांग)'],
          gu: ['1 કપ ક્વિનોઆ, રાંધેલા', '1/2 કપ ચણા, શેકેલા', '1/2 એવોકાડો, સમારેલા', '1/2 કપ શક્કરિયા, શેકેલા', '2 ચમચી તાહિની', '1 ચમચી લીંબુનો રસ', 'તાજી પાલક', 'બીજ (તલ/હેમ્પ)']
        },
        instructions: {
          en: ['Place quinoa as a base in a bowl.', 'Arrange chickpeas, avocado, sweet potato, and spinach in sections.', 'Whisk tahini and lemon juice with water to make dressing.', 'Drizzle dressing over bowl and sprinkle seeds.'],
          hi: ['एक कटोरे में क्विनोआ को आधार के रूप में रखें।', 'छोले, एवोकैडो, शकरकंद और पालक को अलग-अलग हिस्सों में व्यवस्थित करें।', 'ड्रेसिंग बनाने के लिए ताहिनी और नींबू के रस को पानी के साथ मिलाएं।', 'कटोरे पर ड्रेसिंग डालें और बीज छिड़कें।'],
          gu: ['એક બાઉલમાં ક્વિનોઆને બેઝ તરીકે રાખો.', 'ચણા, એવોકાડો, શક્કરિયા અને પાલકને વિભાગોમાં ગોઠવો.', 'ડ્રેસિંગ બનાવવા માટે તાહિની અને લીંબુના રસને પાણી સાથે મિક્સ કરો.', 'બાઉલ પર ડ્રેસિંગ નાખો અને બીજ છાંટો.']
        }
      },
      24: { // Chickpea Curry
        ingredients: {
          en: ['2 cups Chickpeas, boiled', '1 Onion, chopped', '2 Tomatoes, pureed', '1 cup Coconut milk', '1 tbsp Curry powder', '1 tbsp Lime juice', 'Ginger-garlic paste', 'Fresh coriander'],
          hi: ['2 कप छोले, उबले हुए', '1 प्याज, कटा हुआ', '2 टमाटर, प्यूरी', '1 कप नारियल का दूध', '1 बड़ा चम्मच करी पाउडर', '1 बड़ा चम्मच नींबू का रस', 'अदरक-लहसुन का पेस्ट', 'ताजा धनिया'],
          gu: ['2 કપ ચણા, બાફેલા', '1 ડુંગળી, સમારેલી', '2 ટામેટા, પ્યુરી', '1 કપ નાળિયેરનું દૂધ', '1 ચમચી કરી પાવડર', '1 ચમચી લીંબુનો રસ', 'આદુ-લસણની પેસ્ટ', 'તાજા ધાણા']
        },
        instructions: {
          en: ['Sauté onion and ginger-garlic paste.', 'Add tomato puree and curry powder. Cook for 5 mins.', 'Add chickpeas and coconut milk. Simmer until thickened.', 'Stir in lime juice and garnish with coriander.'],
          hi: ['प्याज और अदरक-लहसुन का पेस्ट भूनें।', 'टमाटर की प्यूरी और करी पाउडर डालें। 5 मिनट तक पकाएं।', 'छोले और नारियल का दूध डालें। गाढ़ा होने तक धीमी आंच पर पकाएं।', 'नींबू का रस मिलाएं और धनिये से सजाएं।'],
          gu: ['ડુંગળી અને આદુ-લસણની પેસ્ટ સાંતળો.', 'ટામેટા પ્યુરી અને કરી પાવડર ઉમેરો. 5 મિનિટ માટે રાંધો.', 'ચણા અને નાળિયેરનું દૂધ ઉમેરો. ઘટ્ટ થાય ત્યાં સુધી ઉકાળો.', 'લીંબુનો રસ મિક્સ કરો અને ધાણાથી ગાર્નિશ કરો.']
        }
      },
      25: { // Vegan Pancakes
        ingredients: {
          en: ['1 cup All-purpose flour', '1 tbsp Baking powder', '1 cup Soy milk', '1 tbsp Apple cider vinegar', '2 tbsp Maple syrup', '1 tsp Vanilla extract', 'Pinch of salt', 'Vegan butter/Oil'],
          hi: ['1 कप मैदा', '1 बड़ा चम्मच बेकिंग पाउडर', '1 कप सोया दूध', '1 बड़ा चम्मच सेब का सिरका', '2 बड़े चम्मच मेपल सिरप', '1 छोटा चम्मच वनीला एक्सट्रैक्ट', 'चुटकी भर नमक', 'वेगन मक्खन/तेल'],
          gu: ['1 કપ મેંદો', '1 ચમચી બેકિંગ પાવડર', '1 કપ સોયા દૂધ', '1 ચમચી સફરજનનો વિનેગર', '2 ચમચી મેપલ સીરપ', '1 ચમચી વેનીલા એક્સટ્રેક્ટ', 'ચપટી મીઠું', 'વેગન માખણ/તેલ']
        },
        instructions: {
          en: ['Mix soy milk and vinegar. Let sit for 5 mins.', 'Whisk dry ingredients in a bowl.', 'Combine wet and dry ingredients. Do not overmix.', 'Cook on hot skillet until bubbles form. Flip and brown.'],
          hi: ['सोया दूध और सिरका मिलाएं। 5 मिनट तक बैठने दें।', 'एक कटोरे में सूखी सामग्री मिलाएं।', 'गीली और सूखी सामग्री को मिलाएं। ज्यादा न मिलाएं।', 'गर्म तवे पर बुलबुले बनने तक पकाएं। पलटें और भूरा करें।'],
          gu: ['સોયા દૂધ અને વિનેગર મિક્સ કરો. 5 મિનિટ માટે રહેવા દો.', 'એક બાઉલમાં સૂકી સામગ્રી મિક્સ કરો.', 'ભીની અને સૂકી સામગ્રી મિક્સ કરો. વધુ પડતું મિક્સ ન કરો.', 'ગરમ તવા પર પરપોટા થાય ત્યાં સુધી રાંધો. પલટાવો અને બ્રાઉન કરો.']
        }
      },
      26: { // Mushroom Risotto
        ingredients: {
          en: ['1 cup Arborio rice', '2 cups Mixed mushrooms, sliced', '3 cups Veg broth, warm', '1/4 cup Nutritional yeast', '1 Shallot, minced', '2 tbsp Olive oil', '1/4 cup White wine (optional)', 'Fresh thyme'],
          hi: ['1 कप आर्बोरियो चावल', '2 कप मिश्रित मशरूम, कटे हुए', '3 कप वेज ब्रोथ, गर्म', '1/4 कप न्यूट्रिशनल यीस्ट', '1 छोटा प्याज, बारीक कटा हुआ', '2 बड़े चम्मच जैतून का तेल', '1/4 कप व्हाइट वाइन (वैकल्पिक)', 'ताजा अजवायन के फूल'],
          gu: ['1 કપ આર્બોરિયો ચોખા', '2 કપ મિશ્ર મશરૂમ, સમારેલા', '3 કપ વેજ બ્રોથ, ગરમ', '1/4 કપ ન્યુટ્રિશનલ યીસ્ટ', '1 શેલોટ, ઝીણું સમારેલું', '2 ચમચી ઓલિવ તેલ', '1/4 કપ વ્હાઇટ વાઇન (વૈકલ્પિક)', 'તાજા થાઇમ']
        },
        instructions: {
          en: ['Sauté mushrooms and set aside.', 'Sauté shallot and rice until translucent.', 'Add wine, then add broth one ladle at a time, stirring.', 'Once rice is cooked, stir in mushrooms, yeast, and thyme.'],
          hi: ['मशरूम भूनें और एक तरफ रख दें।', 'प्याज और चावल को पारभासी होने तक भूनें।', 'वाइन डालें, फिर एक-एक कर शोरबा डालें और हिलाते रहें।', 'चावल पक जाने पर मशरूम, यीस्ट और अजवायन मिलाएं।'],
          gu: ['મશરૂમ સાંતળો અને બાજુ પર રાખો.', 'શેલોટ અને ચોખાને પારદર્શક થાય ત્યાં સુધી સાંતળો.', 'વાઇન ઉમેરો, પછી એક સમયે એક ચમચો બ્રોથ ઉમેરો અને હલાવતા રહો.', 'ચોખા રંધાઈ જાય એટલે મશરૂમ, યીસ્ટ અને થાઇમ મિક્સ કરો.']
        }
      },
      27: { // Roasted Vegetables
        ingredients: {
          en: ['2 cups Broccoli & Carrots', '1 Red Onion, chunks', '2 tbsp Olive oil', '1 tsp Garlic powder', '1 tsp Dried rosemary', 'Salt & Pepper', '1 tbsp Balsamic glaze'],
          hi: ['2 कप ब्रोकली और गाजर', '1 लाल प्याज, टुकड़ों में', '2 बड़े चम्मच जैतून का तेल', '1 छोटा चम्मच लहसुन पाउडर', '1 छोटा चम्मच सूखी मेंहदी', 'नमक और काली मिर्च', '1 बड़ा चम्मच बाल्समिक ग्लेज'],
          gu: ['2 કપ બ્રોકોલી અને ગાજર', '1 લાલ ડુંગળી, ટુકડા', '2 ચમચી ઓલિવ તેલ', '1 ચમચી ગાર્લિક પાવડર', '1 ચમચી ડ્રાય રોઝમેરી', 'મીઠું અને મરી', '1 ચમચી બાલસેમિક ગ્લેઝ']
        },
        instructions: {
          en: ['Toss veggies with oil, herbs, and seasonings.', 'Spread on a baking sheet.', 'Roast at 200°C for 25-30 mins.', 'Drizzle with balsamic glaze before serving.'],
          hi: ['सब्जियों को तेल, जड़ी-बूटियों और मसालों के साथ मिलाएं।', 'एक बेकिंग शीट पर फैलाएं।', '200°C पर 25-30 मिनट तक भूनें।', 'परोसने से पहले बाल्समिक ग्लेज डालें।'],
          gu: ['શાકભાજીને તેલ, હર્બ્સ અને મસાલા સાથે મિક્સ કરો.', 'બેકિંગ શીટ પર ફેલાવો.', '200°C પર 25-30 મિનિટ માટે શેકો.', 'પીરસતા પહેલા બાલસેમિક ગ્લેઝ નાખો.']
        }
      },
      28: { // Vegan Brownies
        ingredients: {
          en: ['1 cup Flour', '1/2 cup Cocoa powder', '1 cup Sugar', '1/2 cup Melted coconut oil', '1/2 cup Soy milk', '1/2 cup Vegan chocolate chips', 'Vanilla extract'],
          hi: ['1 कप मैदा', '1/2 कप कोको पाउडर', '1 कप चीनी', '1/2 कप पिघला हुआ नारियल तेल', '1/2 कप सोया दूध', '1/2 कप वेगन चॉकलेट चिप्स', 'वनीला एक्सट्रैक्ट'],
          gu: ['1 કપ મેંદો', '1/2 કપ કોકો પાવડર', '1 કપ ખાંડ', '1/2 કપ ઓગળેલું નાળિયેર તેલ', '1/2 કપ સોયા દૂધ', '1/2 કપ વેગન ચોકલેટ ચિપ્સ', 'વેનીલા એક્સટ્રેક્ટ']
        },
        instructions: {
          en: ['Mix wet and dry ingredients separately, then combine.', 'Fold in chocolate chips.', 'Pour into a lined pan and bake at 180°C for 25 mins.', 'Cool completely before slicing.'],
          hi: ['गीली और सूखी सामग्री को अलग-अलग मिलाएं, फिर एक साथ मिलाएं।', 'चॉकलेट चिप्स मिलाएं।', 'एक लाइन वाले पैन में डालें और 180°C पर 25 मिनट तक बेक करें।', 'काटने से पहले पूरी तरह ठंडा होने दें।'],
          gu: ['ભીની અને સૂકી સામગ્રી અલગથી મિક્સ કરો, પછી ભેગી કરો.', 'ચોકલેટ ચિપ્સ ઉમેરો.', 'લાઇન કરેલા પાનમાં રેડો અને 180°C પર 25 મિનિટ માટે બેક કરો.', 'કાપતા પહેલા સંપૂર્ણપણે ઠંડુ થવા દો.']
        }
      },
      29: { // Lentil Soup
        ingredients: {
          en: ['1 cup Brown lentils, rinsed', '1 Onion, chopped', '2 Carrots, diced', '4 cups Veg broth', '1 can Diced tomatoes', '2 tsp Cumin', 'Fresh spinach', 'Lemon juice'],
          hi: ['1 कप भूरी दाल, धुली हुई', '1 प्याज, कटा हुआ', '2 गाजर, कटी हुई', '4 कप वेज ब्रोथ', '1 कैन कटे हुए टमाटर', '2 छोटे चम्मच जीरा', 'ताजा पालक', 'नींबू का रस'],
          gu: ['1 કપ બ્રાઉન મસૂર દાળ, ધોયેલી', '1 ડુંગળી, સમારેલી', '2 ગાજર, ટુકડા કરેલા', '4 કપ વેજ બ્રોથ', '1 કેન ટુકડા કરેલા ટામેટા', '2 ચમચી જીરું', 'તાજી પાલક', 'લીંબુનો રસ']
        },
        instructions: {
          en: ['Sauté onion and carrots.', 'Add lentils, broth, tomatoes, and cumin.', 'Simmer for 30 mins until lentils are tender.', 'Stir in spinach and lemon juice. Serve warm.'],
          hi: ['प्याज और गाजर भूनें।', 'दाल, शोरबा, टमाटर और जीरा डालें।', 'दाल के नरम होने तक 30 मिनट तक धीमी आंच पर पकाएं।', 'पालक और नींबू का रस मिलाएं। गरमागरम परोसें।'],
          gu: ['ડુંગળી અને ગાજર સાંતળો.', 'મસૂર, બ્રોથ, ટામેટા અને જીરું ઉમેરો.', 'મસૂર નરમ થાય ત્યાં સુધી 30 મિનિટ માટે ઉકાળો.', 'તાજી પાલક અને લીંબુનો રસ મિક્સ કરો. ગરમ સર્વ કરો.']
        }
      },
      30: { // Avocado Toast
        ingredients: {
          en: ['2 slices Sourdough bread', '1 Ripe Avocado', '1 tsp Lemon juice', 'Red pepper flakes', 'Salt & Pepper', 'Olive oil'],
          hi: ['2 स्लाइस खमीरी रोटी', '1 पका हुआ एवोकैडो', '1 छोटा चम्मच नींबू का रस', 'लाल मिर्च के फ्लेक्स', 'नमक और काली मिर्च', 'जैतून का तेल'],
          gu: ['2 સ્લાઇસ સોર્ડો બ્રેડ', '1 પાકું એવોકાડો', '1 ચમચી લીંબુનો રસ', 'લાલ મરચું ફ્લેક્સ', 'મીઠું અને મરી', 'ઓલિવ તેલ']
        },
        instructions: {
          en: ['Toast bread until golden.', 'Mash avocado with lemon juice, salt, and pepper.', 'Spread avocado onto toast.', 'Top with red pepper flakes and a drizzle of oil.'],
          hi: ['ब्रेड को सुनहरा होने तक टोस्ट करें।', 'नींबू का रस, नमक और काली मिर्च के साथ एवोकैडो को मैश करें।', 'टोस्ट पर एवोकैडो फैलाएं।', 'लाल मिर्च के फ्लेक्स और थोड़ा सा तेल डालें।'],
          gu: ['બ્રેડને ગોલ્ડન થાય ત્યાં સુધી ટોસ્ટ કરો.', 'લીંબુનો રસ, મીઠું અને મરી સાથે એવોકાડો મેશ કરો.', 'એવોકાડો બ્રેડ પર ફેલાવો.', 'લાલ મરચું ફ્લેક્સ અને થોડું તેલ ઉપરથી નાખો.']
        }
      },
      31: { // Jain Pav Bhaji
        ingredients: {
          en: ['4 Raw bananas, boiled & mashed', '1 cup Cauliflower, grated', '1/2 cup Green peas', '1/2 cup Capsicum, chopped', '4 Tomatoes, finely chopped', '2 tbsp Butter', '2 tbsp Jain Pav Bhaji masala', 'Salt & Lemon juice'],
          hi: ['4 कच्चे केले, उबले और मसले हुए', '1 कप फूलगोभी, कद्दूकस की हुई', '1/2 कप हरी मटर', '1/2 कप शिमला मिर्च, कटी हुई', '4 टमाटर, बारीक कटे हुए', '2 बड़े चम्मच मक्खन', '2 बड़े चम्मच जैन पाव भाजी मसाला', 'नमक और नींबू का रस'],
          gu: ['4 કાચા કેળા, બાફેલા અને મેશ કરેલા', '1 કપ ફુલેવર, છીણેલું', '1/2 કપ લીલા વટાણા', '1/2 કપ કેપ્સિકમ, સમારેલા', '4 ટામેટા, ઝીણા સમારેલા', '2 ચમચી માખણ', '2 ચમચી જૈન પાવ ભાજી મસાલો', 'મીઠું અને લીંબુનો રસ']
        },
        instructions: {
          en: ['Sauté tomatoes and capsicum in butter.', 'Add mashed bananas, peas, and cauliflower.', 'Add masala and salt. Mash well while cooking.', 'Serve hot with buttered buns (Pav).'],
          hi: ['टमाटर और शिमला मिर्च को मक्खन में भूनें।', 'मसले हुए केले, मटर और फूलगोभी डालें।', 'मसाला और नमक डालें। पकाते समय अच्छी तरह मैश करें।', 'मक्खन लगे बन (पाव) के साथ गरमागरम परोसें।'],
          gu: ['ટામેટા અને કેપ્સિકમને માખણમાં સાંતળો.', 'મેશ કરેલા કેળા, વટાણા અને ફુલેવર ઉમેરો.', 'મસાલો અને મીઠું ઉમેરો. રાંધતી વખતે બરાબર મેશ કરો.', 'માખણવાળા પાઉં સાથે ગરમ સર્વ કરો.']
        }
      },
      32: { // Raw Banana Kofta (Jain)
        ingredients: {
          en: ['3 Raw bananas, boiled', '1/2 cup Gram flour', '1 tsp Red chili powder', '1 tsp Cumin powder', '3 Tomatoes, pureed', '1/2 cup Yogurt', 'Cashews', 'Oil for frying'],
          hi: ['3 कच्चे केले, उबले हुए', '1/2 कप बेसन', '1 छोटा चम्मच लाल मिर्च पाउडर', '1 छोटा चम्मच जीरा पाउडर', '3 टमाटर, प्यूरी', '1/2 कप दही', 'काजू', 'तलने के लिए तेल'],
          gu: ['3 કાચા કેળા, બાફેલા', '1/2 કપ ચણાનો લોટ', '1 ચમચી લાલ મરચું પાવડર', '1 ચમચી જીરું પાવડર', '3 ટામેટા, પ્યુરી', '1/2 કપ દહીં', 'કાજુ', 'તળવા માટે તેલ']
        },
        instructions: {
          en: ['Mash bananas with flour and spices. Form balls and fry.', 'Prepare gravy with tomato puree and yogurt.', 'Add spices and cashews. Simmer until thick.', 'Add fried koftas and serve hot.'],
          hi: ['केले को आटे और मसालों के साथ मैश करें। गोले बनाकर तलें।', 'टमाटर की प्यूरी और दही से ग्रेवी तैयार करें।', 'मसाले और काजू डालें। गाढ़ा होने तक धीमी आंच पर पकाएं।', 'तले हुए कोफ्ते डालें और गरमागरम परोसें।'],
          gu: ['કેળાને લોટ અને મસાલા સાથે મેશ કરો. ગોળા બનાવીને તળો.', 'ટામેટા પ્યુરી અને દહીં સાથે ગ્રેવી તૈયાર કરો.', 'મસાલા અને કાજુ ઉમેરો. ઘટ્ટ થાય ત્યાં સુધી ઉકાળો.', 'તળેલા કોફ્તા ઉમેરો અને ગરમ સર્વ કરો.']
        }
      },
      33: { // Jain Chole
        ingredients: {
          en: ['2 cups Chickpeas, soaked', '3 Tomatoes, pureed', '1 tsp Cumin', '1 tbsp Chana masala (Jain)', '1 tsp Anardana powder', 'Fresh coriander', 'Oil'],
          hi: ['2 कप छोले, भिगोए हुए', '3 टमाटर, प्यूरी', '1 छोटा चम्मच जीरा', '1 बड़ा चम्मच चना मसाला (जैन)', '1 छोटा चम्मच अनारदाना पाउडर', 'ताजा धनिया', 'तेल'],
          gu: ['2 કપ ચણા, પલાળેલા', '3 ટામેટા, પ્યુરી', '1 ચમચી જીરું', '1 ચમચી ચણા મસાલો (જૈન)', '1 ચમચી અનારદાણા પાવડર', 'તાજા ધાણા', 'તેલ']
        },
        instructions: {
          en: ['Pressure cook chickpeas until tender.', 'Sauté tomatoes with spices and anardana powder.', 'Add chickpeas and simmer for 15 mins.', 'Garnish with coriander and serve.'],
          hi: ['छोले को नरम होने तक प्रेशर कुक करें।', 'टमाटर को मसालों और अनारदाना पाउडर के साथ भूनें।', 'छोले डालें और 15 मिनट तक धीमी आंच पर पकाएं।', 'धनिये से सजाएं और परोसें।'],
          gu: ['ચણાને નરમ થાય ત્યાં સુધી પ્રેશર કુક કરો.', 'ટામેટાને મસાલા અને અનારદાણા પાવડર સાથે સાંતળો.', 'ચણા ઉમેરો અને 15 મિનિટ માટે ઉકાળો.', 'ધાણાથી ગાર્નિશ કરો અને સર્વ કરો.']
        }
      },
      34: { // Tomato Soup (Jain)
        ingredients: {
          en: ['6 Tomatoes, chopped', '1 tbsp Butter', '1 tsp Black pepper', '1 tbsp Sugar', 'Salt', 'Cornflour slurry'],
          hi: ['6 टमाटर, कटे हुए', '1 बड़ा चम्मच मक्खन', '1 छोटा चम्मच काली मिर्च', '1 बड़ा चम्मच चीनी', 'नमक', 'कॉर्नफ्लोर का घोल'],
          gu: ['6 ટામેટા, સમારેલા', '1 ચમચી માખણ', '1 ચમચી મરી પાવડર', '1 ચમચી ખાંડ', 'મીઠું', 'કોર્નફ્લોરની સ્લરી']
        },
        instructions: {
          en: ['Boil tomatoes with water and blend.', 'Strain and return to pan.', 'Add butter, sugar, salt, and pepper.', 'Thicken with cornflour slurry and serve with croutons.'],
          hi: ['टमाटर को पानी के साथ उबालें और ब्लेंड करें।', 'छान लें और वापस पैन में डालें।', 'मक्खन, चीनी, नमक और काली मिर्च डालें।', 'कॉर्नफ्लोर के घोल से गाढ़ा करें और क्राउटन के साथ परोसें।'],
          gu: ['ટામેટાને પાણી સાથે ઉકાળો અને બ્લેન્ડ કરો.', 'ગાળી લો અને પાછા પેનમાં રેડો.', 'માખણ, ખાંડ, મીઠું અને મરી ઉમેરો.', 'કોર્નફ્લોર સ્લરીથી ઘટ્ટ કરો અને ક્રૂટોન્સ સાથે સર્વ કરો.']
        }
      },
      35: { // Jain Dal Makhani
        ingredients: {
          en: ['1 cup Black lentils', '1/4 cup Rajma', '1/2 cup Tomato puree', '1/4 cup Butter', '1/2 cup Cream', 'Spices (No Onion/Garlic)'],
          hi: ['1 कप काली दाल', '1/4 कप राजमा', '1/2 कप टमाटर प्यूरी', '1/4 कप मक्खन', '1/2 कप क्रीम', 'मसाले (बिना प्याज/लहसुन)'],
          gu: ['1 કપ કાળી દાળ', '1/4 કપ રાજમા', '1/2 કપ ટામેટા પ્યુરી', '1/4 કપ માખણ', '1/2 કપ ક્રીમ', 'મસાલા (ડુંગળી/લસણ વગર)']
        },
        instructions: {
          en: ['Cook lentils until very soft.', 'Prepare masala with butter and tomato puree.', 'Add spices and cream.', 'Simmer for 30 mins and serve.'],
          hi: ['दाल को बहुत नरम होने तक पकाएं।', 'मक्खन और टमाटर की प्यूरी के साथ मसाला तैयार करें।', 'मसाले और क्रीम डालें।', '30 मिनट तक धीमी आंच पर पकाएं और परोसें।'],
          gu: ['દાળને ખૂબ નરમ થાય ત્યાં સુધી રાંધો.', 'માખણ અને ટામેટા પ્યુરી સાથે મસાલો તૈયાર કરો.', 'મસાલા અને ક્રીમ ઉમેરો.', '30 મિનિટ માટે ઉકાળો અને સર્વ કરો.']
        }
      },
      36: { // Paneer Butter Masala (Jain)
        ingredients: {
          en: ['250g Paneer', '3 Tomatoes, pureed', '1/2 cup Cashew paste', '2 tbsp Butter', '1/2 cup Cream', 'Jain Spices'],
          hi: ['250 ग्राम पनीर', '3 टमाटर, प्यूरी', '1/2 कप काजू का पेस्ट', '2 बड़े चम्मच मक्खन', '1/2 कप क्रीम', 'जैन मसाले'],
          gu: ['250 ગ્રામ પનીર', '3 ટામેટા, પ્યુરી', '1/2 કપ કાજુની પેસ્ટ', '2 ચમચી માખણ', '1/2 કપ ક્રીમ', 'જૈન મસાલા']
        },
        instructions: {
          en: ['Sauté tomato puree in butter.', 'Mix in cashew paste and cream.', 'Add spices and paneer cubes.', 'Simmer for 5 mins and garnish with coriander.'],
          hi: ['मक्खन में टमाटर की प्यूरी भूनें।', 'काजू का पेस्ट और क्रीम मिलाएं।', 'मसाले और पनीर के टुकड़े डालें।', '5 मिनट तक धीमी आंच पर पकाएं और धनिये से सजाएं।'],
          gu: ['ટામેટા પ્યુરીને માખણમાં સાંતળો.', 'કાજુની પેસ્ટ અને ક્રીમ મિક્સ કરો.', 'મસાલા અને પનીરના ટુકડા ઉમેરો.', '5 મિનિટ માટે ઉકાળો અને ધાણાથી ગાર્નિશ કરો.']
        }
      },
      37: { // Khandvi
        ingredients: {
          en: ['1 cup Gram flour', '1 cup Yogurt', '2 cups Water', '1 tsp Turmeric', 'Mustard seeds', 'Curry leaves', 'Grated coconut'],
          hi: ['1 कप बेसन', '1 कप दही', '2 कप पानी', '1 छोटा चम्मच हल्दी', 'सरसों के बीज', 'करी पत्ता', 'कद्दूकस किया हुआ नारियल'],
          gu: ['1 કપ ચણાનો લોટ', '1 કપ દહીં', '2 કપ પાણી', '1 ચમચી હળદર', 'રાઈ', 'મીઠો લીમડો', 'છીણેલું નાળિયેર']
        },
        instructions: {
          en: ['Mix flour, yogurt, and water. Cook until thick.', 'Spread thinly on a plate and let cool.', 'Cut into strips and roll.', 'Temper with mustard seeds and curry leaves. Garnish with coconut.'],
          hi: ['बेसन, दही और पानी मिलाएं। गाढ़ा होने तक पकाएं।', 'एक प्लेट पर पतला फैलाएं और ठंडा होने दें।', 'पट्टियों में काटें और रोल करें।', 'सरसों के बीज और करी पत्ते का तड़का लगाएं। नारियल से सजाएं।'],
          gu: ['લોટ, દહીં અને પાણી મિક્સ કરો. ઘટ્ટ થાય ત્યાં સુધી રાંધો.', 'પ્લેટ પર પાતળું ફેલાવો અને ઠંડુ થવા દો.', 'પટ્ટીઓમાં કાપો અને રોલ કરો.', 'રાઈ અને મીઠા લીમડાથી વઘાર કરો. નાળિયેરથી ગાર્નિશ કરો.']
        }
      },
      38: { // Dhokla
        ingredients: {
          en: ['2 cups Gram flour', '1/2 cup Yogurt', '1 tsp Lemon juice', '1 tsp Eno', 'Mustard seeds', 'Green chilies', 'Curry leaves'],
          hi: ['2 कप बेसन', '1/2 कप दही', '1 छोटा चम्मच नींबू का रस', '1 छोटा चम्मच ईनो', 'सरसों के बीज', 'हरी मिर्च', 'करी पत्ता'],
          gu: ['2 કપ ચણાનો લોટ', '1/2 કપ દહીં', '1 ચમચી લીંબુનો રસ', '1 ચમચી ઈનો', 'રાઈ', 'લીલા મરચાં', 'મીઠો લીમડો']
        },
        instructions: {
          en: ['Mix flour, yogurt, and water. Add Eno just before steaming.', 'Steam for 15 mins.', 'Temper with mustard seeds, chilies, and curry leaves.', 'Cut into squares and serve hot.'],
          hi: ['बेसन, दही और पानी मिलाएं। भाप देने से ठीक पहले ईनो डालें।', '15 मिनट तक भाप में पकाएं।', 'सरसों के बीज, मिर्च और करी पत्ते का तड़का लगाएं।', 'चौकोर टुकड़ों में काटें और गरमागरम परोसें।'],
          gu: ['લોટ, દહીં અને પાણી મિક્સ કરો. બાફતા પહેલા ઈનો ઉમેરો.', '15 મિનિટ માટે બાફો.', 'રાઈ, મરચાં અને મીઠા લીમડાથી વઘાર કરો.', 'ચોરસ ટુકડામાં કાપો અને ગરમ સર્વ કરો.']
        }
      },
      39: { // Jain Vada Pav
        ingredients: {
          en: ['4 Raw bananas, mashed', '1 cup Gram flour', 'Pav buns', 'Mustard seeds', 'Curry leaves', 'Chutneys (Jain)'],
          hi: ['4 कच्चे केले, मसले हुए', '1 कप बेसन', 'पाव बन', 'सरसों के बीज', 'करी पत्ता', 'चटनी (जैन)'],
          gu: ['4 કાચા કેળા, મેશ કરેલા', '1 કપ ચણાનો લોટ', 'પાવ', 'રાઈ', 'મીઠો લીમડો', 'ચટણી (જૈન)']
        },
        instructions: {
          en: ['Make vada balls from mashed bananas and spices.', 'Dip in gram flour batter and deep fry.', 'Place vada inside pav with chutneys.', 'Serve hot with fried chilies.'],
          hi: ['मसले हुए केले और मसालों से वड़ा बॉल बनाएं।', 'बेसन के घोल में डुबोएं और डीप फ्राई करें।', 'पाव के अंदर चटनी के साथ वड़ा रखें।', 'तली हुई मिर्च के साथ गरमागरम परोसें।'],
          gu: ['મેશ કરેલા કેળા અને મસાલામાંથી વડા બનાવો.', 'ચણાના લોટના ખીરામાં બોળીને ડીપ ફ્રાય કરો.', 'ચટણી સાથે પાવની અંદર વડા મૂકો.', 'તળેલા મરચાં સાથે ગરમ સર્વ કરો.']
        }
      },
      40: { // Moong Dal Halwa
        ingredients: {
          en: ['1 cup Moong dal, soaked & ground', '1/2 cup Ghee', '1 cup Sugar', '1 cup Milk', 'Cardamom powder', 'Almonds & Pistachios'],
          hi: ['1 कप मूंग दाल, भिगोई और पिसी हुई', '1/2 कप घी', '1 कप चीनी', '1 कप दूध', 'इलायची पाउडर', 'बादाम और पिस्ता'],
          gu: ['1 કપ મગની દાળ, પલાળેલી અને પીસેલી', '1/2 કપ ઘી', '1 કપ ખાંડ', '1 કપ દૂધ', 'ઈલાયચી પાવડર', 'બદામ અને પિસ્તા']
        },
        instructions: {
          en: ['Roast dal paste in ghee until golden.', 'Add milk and cook until absorbed.', 'Add sugar and cardamom. Stir until ghee separates.', 'Garnish with nuts and serve warm.'],
          hi: ['दाल के पेस्ट को घी में सुनहरा होने तक भूनें।', 'दूध डालें और सोखने तक पकाएं।', 'चीनी और इलायची डालें। घी अलग होने तक हिलाएं।', 'मेवे से सजाएं और गरमागरम परोसें।'],
          gu: ['મગની દાળની પેસ્ટને ઘીમાં ગોલ્ડન થાય ત્યાં સુધી શેકો.', 'દૂધ ઉમેરો અને શોષાઈ જાય ત્યાં સુધી રાંધો.', 'ખાંડ અને ઈલાયચી ઉમેરો. ઘી છૂટું પડે ત્યાં સુધી હલાવો.', 'નટ્સથી ગાર્નિશ કરો અને ગરમ સર્વ કરો.']
        }
      },
      41: { // Quinoa Salad
        ingredients: {
          en: ['1 cup Quinoa', '1/2 cup Bell peppers', '1/2 cup Cucumber', '1/4 cup Olive oil', '1 tbsp Lemon juice', 'Salt & Pepper'],
          hi: ['1 कप क्विनोआ', '1/2 कप शिमला मिर्च', '1/2 कप खीरा', '1/4 कप जैतून का तेल', '1 बड़ा चम्मच नींबू का रस', 'नमक और काली मिर्च'],
          gu: ['1 કપ ક્વિનોઆ', '1/2 કપ કેપ્સિકમ', '1/2 કપ કાકડી', '1/4 કપ ઓલિવ તેલ', '1 ચમચી લીંબુનો રસ', 'મીઠું અને મરી']
        },
        instructions: {
          en: ['Cook quinoa and let cool.', 'Mix with chopped vegetables.', 'Whisk oil and lemon juice. Pour over salad.', 'Season with salt and pepper. Serve chilled.'],
          hi: ['क्विनोआ को पकाएं और ठंडा होने दें।', 'कटी हुई सब्जियों के साथ मिलाएं।', 'तेल और नींबू का रस मिलाएं। सलाद पर डालें।', 'नमक और काली मिर्च के साथ स्वाद बढ़ाएं। ठंडा परोसें।'],
          gu: ['ક્વિનોઆ રાંધો અને ઠંડુ થવા દો.', 'સમારેલા શાકભાજી સાથે મિક્સ કરો.', 'તેલ અને લીંબુનો રસ મિક્સ કરો. સલાડ પર રેડો.', 'મીઠું અને મરી ઉમેરો. ઠંડુ સર્વ કરો.']
        }
      },
      42: { // Grilled Salmon
        ingredients: {
          en: ['2 Salmon fillets', '2 tbsp Olive oil', '1 tbsp Lemon juice', '1 tsp Garlic powder', 'Fresh dill', 'Salt & Pepper'],
          hi: ['2 सैल्मन फिलेट्स', '2 बड़े चम्मच जैतून का तेल', '1 बड़ा चम्मच नींबू का रस', '1 छोटा चम्मच लहसुन पाउडर', 'ताजा डिल', 'नमक और काली मिर्च'],
          gu: ['2 સેલ્મન ફિલેટ્સ', '2 ચમચી ઓલિવ તેલ', '1 ચમચી લીંબુનો રસ', '1 ચમચી ગાર્લિક પાવડર', 'તાજા ડિલ', 'મીઠું અને મરી']
        },
        instructions: {
          en: ['Season salmon with oil, lemon, and spices.', 'Preheat grill to medium-high.', 'Grill for 5-6 mins per side.', 'Garnish with dill and serve with roasted veggies.'],
          hi: ['सैल्मन को तेल, नींबू और मसालों के साथ सीजन करें।', 'ग्रिल को मध्यम-तेज पर प्रीहीट करें।', 'प्रत्येक तरफ 5-6 मिनट तक ग्रिल करें।', 'डिल से सजाएं और भुनी हुई सब्जियों के साथ परोसें।'],
          gu: ['સેલ્મનને તેલ, લીંબુ અને મસાલા સાથે સીઝન કરો.', 'ગ્રીલને મધ્યમ-ઉંચી આંચ પર પ્રીહીટ કરો.', 'દરેક બાજુ 5-6 મિનિટ માટે ગ્રીલ કરો.', 'ડિલથી ગાર્નિશ કરો અને શેકેલા શાકભાજી સાથે સર્વ કરો.']
        }
      },
      43: { // Gluten-Free Pizza
        ingredients: {
          en: ['1 GF Pizza crust', '1/2 cup Pizza sauce', '1 cup GF Mozzarella', 'Toppings (Veggies/Meat)', 'Oregano & Chili flakes'],
          hi: ['1 जीएफ पिज्जा क्रस्ट', '1/2 कप पिज्जा सॉस', '1 कप जीएफ मोज़ेरेला', 'टॉपिंग्स (सब्जियां/मांस)', 'अजवायन और मिर्च फ्लेक्स'],
          gu: ['1 GF પિઝા ક્રસ્ટ', '1/2 કપ પિઝા સોસ', '1 કપ GF મોઝેરેલા', 'ટોપિંગ્સ (શાકભાજી/માંસ)', 'ઓરેગાનો અને મરચું ફ્લેક્સ']
        },
        instructions: {
          en: ['Preheat oven to 220°C.', 'Spread sauce and cheese on crust.', 'Add desired toppings.', 'Bake for 12-15 mins until cheese is bubbly.'],
          hi: ['ओवन को 220°C पर प्रीहीट करें।', 'क्रस्ट पर सॉस और पनीर फैलाएं।', 'वांछित टॉपिंग जोड़ें।', 'पनीर में बुलबुले आने तक 12-15 मिनट तक बेक करें।'],
          gu: ['ઓવનને 220°C પર પ્રીહીટ કરો.', 'ક્રસ્ટ પર સોસ અને ચીઝ ફેલાવો.', 'ઇચ્છિત ટોપિંગ ઉમેરો.', 'ચીઝ ઓગળી જાય ત્યાં સુધી 12-15 મિનિટ માટે બેક કરો.']
        }
      },
      44: { // Cauliflower Rice
        ingredients: {
          en: ['1 head Cauliflower', '2 tbsp Olive oil', '1 tsp Garlic powder', 'Salt & Pepper', 'Fresh parsley'],
          hi: ['1 फूलगोभी', '2 बड़े चम्मच जैतून का तेल', '1 छोटा चम्मच लहसुन पाउडर', 'नमक और काली मिर्च', 'ताजा पार्सले'],
          gu: ['1 ફુલેવર', '2 ચમચી ઓલિવ તેલ', '1 ચમચી ગાર્લિક પાવડર', 'મીઠું અને મરી', 'તાજા પાર્સલી']
        },
        instructions: {
          en: ['Grate cauliflower or pulse in food processor.', 'Sauté in oil for 5-8 mins.', 'Add seasonings.', 'Garnish with parsley and serve as a low-carb side.'],
          hi: ['फूलगोभी को कद्दूकस करें या फूड प्रोसेसर में चलाएं।', 'तेल में 5-8 मिनट तक भूनें।', 'मसाले डालें।', 'पार्सले से सजाएं और लो-कार्ब साइड के रूप में परोसें।'],
          gu: ['ફુલેવરને છીણી લો અથવા ફૂડ પ્રોસેસરમાં પલ્સ કરો.', 'તેલમાં 5-8 મિનિટ માટે સાંતળો.', 'મસાલા ઉમેરો.', 'પાર્સલીથી ગાર્નિશ કરો અને લો-કાર્બ સાઇડ તરીકે સર્વ કરો.']
        }
      },
      45: { // Zucchini Noodles
        ingredients: {
          en: ['2 large Zucchini', '1 tbsp Olive oil', '1/2 cup GF Marinara sauce', 'Basil leaves', 'GF Parmesan'],
          hi: ['2 बड़े तोरी', '1 बड़ा चम्मच जैतून का तेल', '1/2 कप जीएफ मारिनारा सॉस', 'तुलसी के पत्ते', 'जीएफ परमेसन'],
          gu: ['2 મોટા દૂધી (ઝુકીની)', '1 ચમચી ઓલિવ તેલ', '1/2 કપ GF મરીનારા સોસ', 'તુલસીના પાન', 'GF પરમેસન']
        },
        instructions: {
          en: ['Spiralize zucchini into noodles.', 'Sauté in oil for 2-3 mins. Do not overcook.', 'Top with warm marinara sauce.', 'Garnish with basil and parmesan.'],
          hi: ['तोरी को नूडल्स के रूप में स्पाइरलाइज़ करें।', 'तेल में 2-3 मिनट तक भूनें। ज्यादा न पकाएं।', 'ऊपर से गरम मारिनारा सॉस डालें।', 'तुलसी और परमेसन से सजाएं।'],
          gu: ['ઝુકીનીને નૂડલ્સની જેમ સ્પાયરલાઈઝ કરો.', 'તેલમાં 2-3 મિનિટ માટે સાંતળો. વધુ પડતું રાંધશો નહીં.', 'ઉપર ગરમ મરીનારા સોસ નાખો.', 'તુલસી અને પરમેસનથી ગાર્નિશ કરો.']
        }
      },
      46: { // GF Brownies
        ingredients: {
          en: ['1 cup GF Flour blend', '1/2 cup Cocoa powder', '1 cup Sugar', '1/2 cup Butter', '2 Eggs', 'Chocolate chips'],
          hi: ['1 कप जीएफ आटे का मिश्रण', '1/2 कप कोको पाउडर', '1 कप चीनी', '1/2 कप मक्खन', '2 अंडे', 'चॉकलेट चिप्स'],
          gu: ['1 કપ GF ફ્લોર બ્લેન્ડ', '1/2 કપ કોકો પાવડર', '1 કપ ખાંડ', '1/2 કપ માખણ', '2 ઈંડા', 'ચોકલેટ ચિપ્સ']
        },
        instructions: {
          en: ['Whisk butter and sugar. Add eggs and vanilla.', 'Fold in flour and cocoa.', 'Bake at 180°C for 30 mins.', 'Cool and slice.'],
          hi: ['मक्खन और चीनी को फेंटें। अंडे और वनीला डालें।', 'आटा और कोको मिलाएं।', '180°C पर 30 मिनट तक बेक करें।', 'ठंडा करें और काटें।'],
          gu: ['માખણ અને ખાંડ મિક્સ કરો. ઈંડા અને વેનીલા ઉમેરો.', 'લોટ અને કોકો પાવડર મિક્સ કરો.', '180°C પર 30 મિનિટ માટે બેક કરો.', 'ઠંડુ કરો અને કાપો.']
        }
      },
      47: { // Chicken and Rice (GF)
        ingredients: {
          en: ['500g Chicken breast', '1 cup White rice', '2 cups GF Chicken broth', '1 tbsp Olive oil', 'Herbs'],
          hi: ['500 ग्राम चिकन ब्रेस्ट', '1 कप सफेद चावल', '2 कप जीएफ चिकन शोरबा', '1 बड़ा चम्मच जैतून का तेल', 'जड़ी बूटी'],
          gu: ['500 ગ્રામ ચિકન બ્રેસ્ટ', '1 કપ સફેદ ચોખા', '2 કપ GF ચિકન બ્રોથ', '1 ચમચી ઓલિવ તેલ', 'હર્બ્સ']
        },
        instructions: {
          en: ['Brown chicken in a pan.', 'Add rice and broth.', 'Cover and simmer for 18-20 mins.', 'Let stand for 5 mins before fluffing with a fork.'],
          hi: ['पैन में चिकन को भूरा करें।', 'चावल और शोरबा डालें।', 'ढकें और 18-20 मिनट तक धीमी आंच पर पकाएं।', 'कांटे से हिलाने से पहले 5 मिनट तक रहने दें।'],
          gu: ['પેનમાં ચિકનને બ્રાઉન કરો.', 'ચોખા અને બ્રોથ ઉમેરો.', 'ઢાંકીને 18-20 મિનિટ માટે ઉકાળો.', 'ચોખાને કાંટાથી હલાવતા પહેલા 5 મિનિટ માટે રહેવા દો.']
        }
      },
      48: { // Stuffed Peppers
        ingredients: {
          en: ['4 Bell peppers', '1 cup Cooked rice', '500g Ground meat/Beans', '1 cup Tomato sauce', 'GF Cheese'],
          hi: ['4 शिमला मिर्च', '1 कप पके हुए चावल', '500 ग्राम कीमा बनाया हुआ मांस/फलियां', '1 कप टमाटर सॉस', 'जीएफ पनीर'],
          gu: ['4 કેપ્સિકમ', '1 કપ રાંધેલા ચોખા', '500 ગ્રામ ખીમો/કઠોળ', '1 કપ ટામેટા સોસ', 'GF ચીઝ']
        },
        instructions: {
          en: ['Remove tops and seeds from peppers.', 'Mix rice, meat/beans, and sauce.', 'Stuff peppers and top with cheese.', 'Bake at 190°C for 30-35 mins.'],
          hi: ['शिमला मिर्च के ऊपर का हिस्सा और बीज निकाल दें।', 'चावल, मांस/फलियां और सॉस मिलाएं।', 'शिमला मिर्च भरें और ऊपर से पनीर डालें।', '190°C पर 30-35 मिनट तक बेक करें।'],
          gu: ['કેપ્સિકમની ટોચ અને બીજ કાઢી લો.', 'ચોખા, માંસ/કઠોળ અને સોસ મિક્સ કરો.', 'કેપ્સિકમ ભરો અને ઉપર ચીઝ નાખો.', '190°C પર 30-35 મિનિટ માટે બેક કરો.']
        }
      },
      49: { // GF Pancakes
        ingredients: {
          en: ['1 cup GF Flour', '1 Egg', '1 cup Milk', '1 tbsp Sugar', 'Baking powder'],
          hi: ['1 कप जीएफ आटा', '1 अंडा', '1 कप दूध', '1 बड़ा चम्मच चीनी', 'बेकिंग पाउडर'],
          gu: ['1 કપ GF લોટ', '1 ઈંડું', '1 કપ દૂધ', '1 ચમચી ખાંડ', 'બેકિંગ પાવડર']
        },
        instructions: {
          en: ['Whisk ingredients into a smooth batter.', 'Cook on a hot griddle.', 'Flip when bubbles form.', 'Serve with GF syrup.'],
          hi: ['सामग्री को चिकने घोल में फेंट लें।', 'गर्म तवे पर पकाएं।', 'बुलबुले बनने पर पलटें।', 'जीएफ सिरप के साथ परोसें।'],
          gu: ['સામગ્રીને સ્મૂધ ખીરામાં મિક્સ કરો.', 'ગરમ તવા પર રાંધો.', 'પરપોટા થાય ત્યારે પલટાવો.', 'GF સીરપ સાથે સર્વ કરો.']
        }
      },
      50: { // Roasted Chicken
        ingredients: {
          en: ['1 Whole Chicken', '2 tbsp Butter', 'Garlic & Lemon', 'Fresh thyme', 'Salt & Pepper'],
          hi: ['1 पूरा चिकन', '2 बड़े चम्मच मक्खन', 'लहसुन और नींबू', 'ताजा अजवायन के फूल', 'नमक और काली मिर्च'],
          gu: ['1 આખું ચિકન', '2 ચમચી માખણ', 'લસણ અને લીંબુ', 'તાજા થાઇમ', 'મીઠું અને મરી']
        },
        instructions: {
          en: ['Rub chicken with butter and spices.', 'Stuff with lemon and garlic.', 'Roast at 200°C for 1 hour.', 'Rest for 10 mins before carving.'],
          hi: ['चिकन पर मक्खन और मसाले रगड़ें।', 'नींबू और लहसुन भरें।', '200°C पर 1 घंटा भूनें।', 'काटने से पहले 10 मिनट तक आराम करने दें।'],
          gu: ['ચિકન પર માખણ અને મસાલા લગાવો.', 'લીંબુ અને લસણ ભરો.', '200°C પર 1 કલાક માટે રોસ્ટ કરો.', 'કાપતા પહેલા 10 મિનિટ માટે રહેવા દો.']
        }
      }
    };

  


    // Helper to get generic details if not specific
    const getDetails = (recipe) => {
      if (RECIPE_DETAILS[recipe.id]) return RECIPE_DETAILS[recipe.id];

      // Default / Generic fallback based on category
      const isJain = recipe.category === 'Jain Food';
      const isVegan = recipe.category === 'Vegan';
      const isNonVeg = recipe.category === 'Non-Vegetarian';

      const mainIng = isJain ? 'Raw banana / Tomato base' : (isVegan ? 'Plant-based ' + recipe.name : recipe.name);

      return {
        ingredients: {
          en: ['1 cup ' + mainIng, '2 tbsp Special Spices', 'Salt & Oil to taste'],
          hi: ['1 कप ' + mainIng, '2 चम्मच खास मसाले', 'स्वादानुसार नमक और तेल'],
          gu: ['1 કપ ' + mainIng, '2 ચમચી ખાસ મસાલા', 'સ્વાદ મુજબ મીઠું અને તેલ']
        },
        instructions: {
          en: ['Prepare all fresh ingredients.', 'Cook the ' + recipe.name + ' on medium heat for ' + recipe.time + '.', 'Garnish appropriately and serve hot.'],
          hi: ['सभी ताजी सामग्री तैयार करें।', recipe.name + ' को मध्यम आँच पर ' + recipe.time + ' तक पकाएँ।', 'उचित तरीके से सजाएँ और गरमागरम परोसें।'],
          gu: ['બધી તાજી સામગ્રી તૈયાર કરો.', recipe.name + ' ને મધ્યમ તાપ પર ' + recipe.time + ' સુધી રાંધો.', 'યોગ્ય રીતે ગાર્નિશ કરો અને ગરમ સર્વ કરો.']
        }
      };
    };

    const enrichedRecipes = recipes.map(r => {
      const details = getDetails(r);
      return {
        ...r,
        ingredients: details.ingredients,
        instructions: details.instructions
      };
    });

    await Recipe.insertMany(enrichedRecipes);

    // Insert a test user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    await User.create({
      username: 'testuser',
      email: 'test@example.com',
      password: hashedPassword
    });

    console.log(`Inserted ${categories.length} categories, ${recipes.length} recipes, and 1 test user successfully`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seed();
