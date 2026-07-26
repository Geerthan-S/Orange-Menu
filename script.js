/**
 * ORANGE TWIST.N.TASTE - PRODUCTION MENU APPLICATION
 * Mobile-First Dynamic Menu Rendering, Live Search, Scroll Sync & Cured Pexels Images
 */

(function () {
  'use strict';
  // Fallback SVG Data URI in case an external image fails to load
  const FALLBACK_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23FFF0E6'/%3E%3Ccircle cx='50' cy='45' r='25' fill='%23FF6B00'/%3E%3Ccircle cx='50' cy='45' r='20' fill='%23FF8C00'/%3E%3Ctext x='50' y='82' font-family='sans-serif' font-size='9' font-weight='bold' fill='%23FF5500' text-anchor='middle'%3EOrange Twist%3C/text%3E%3C/svg%3E";

  // Category Icon Map for Section Headers & Chips
  const CATEGORY_ICONS = {
    'All': '🍽️',
    'Fresh Juice': '🥤',
    'Lemon Items': '🍋',
    'Milkshakes': '🧋',
    'Chill Out': '🍹',
    'Cut Fruits': '🍉',
    'Falooda': '🍧',
    'Lassi': '🥛',
    'Fried Rice': '🍚',
    'Schezwan': '🌶️',
    'Noodles': '🍜',
    'Chinese': '🥡',
    'Sandwich': '🥪',
    'Omelettes': '🍳',
    'Maggi': '🍝'
  };

  const CATEGORY_BANNERS = {
    "Fresh Juice": "https://pixabay.com/get/g070d9e6ebf1fde48f2d699e4d54700820c743ee30feb01115f190afebebdbc067ada8704e7f8bc2954c524d65795459520b0d072639bca36e4b492a6fb73404f_640.jpg",
    "Lemon Items": "https://pixabay.com/get/gf2b20d54b55d42ddb9bd6a132aff1fb875151e1a76c6cbe0de78a2ba776fb8b2e2e0a14316c736c6ad248f89a6c6681a6eee948a0f3678a1526f6d87f5b5ca41_640.jpg",
    "Milkshakes": "https://pixabay.com/get/g1b24bc7ae6d941f372b68986d3820b82ab4f4b7251f5a25150a4365450ac9adbb75bfcedc53d9f32ed5fd96c83536ef13f8becd5a3364000872d96fae31b7e02_640.jpg",
    "Chill Out": "https://pixabay.com/get/gab0133af6f3e4a9bc249eba5ed211919ade4457193e8470654f37448756795c9a62c426ab0fc03760ad67822cde3bead2235e99d700c73de7d0a276463b0fbde_640.png",
    "Cut Fruits": "https://pixabay.com/get/g88fb1d202459a67b6aab6d96113820158c8ed4f9835f32db83e3148a42adc19944985c13d64fa86efb7376827e61d635cd817acb6a01d527e77b9ec77a1bb92f_640.jpg",
    "Falooda": "https://pixabay.com/get/g279c10d7861458f4d540ba4f71ebd7bca19534d3dd7328408a16b46677cff1e546a4b54bc0cfab06fafda2f3d07399a1fa29e8fcc0c76cca8ba4f257d70268c6_640.jpg",
    "Lassi": "https://pixabay.com/get/g10f448ca2d655cd17b8fc868520bf5c7b653f2601126358f8e1f4c3d655dc5383490bcb3da0c9d40c03852425e8c97e9c15dcf1713aba25e31e5219ebaa7625a_640.jpg",
    "Fried Rice": "https://pixabay.com/get/g62f4c9072bcd3742fe0a744dc4ab7e69d7c7fbe96e4a0f5601cf0836242cdc0d24e75f9c270445878205f0a014b66c29_640.jpg",
    "Schezwan": "https://pixabay.com/get/g9a33f0d46e1fcaa6fd17654e6aca137dc7fa348360068eea93ff2be33840d583530baaf6bac40e38b38fe4cde3347c239fbe233a33858614f8df05672641da14_640.jpg",
    "Noodles": "https://pixabay.com/get/g2f57190710fb1cfd1896825d75dcae2e8e2ec5618f9f4810b8e7cd0974e3962ac7322439d2e8f5d49e5d8f34c15e6849a980b9efabdae0cf1443719886806631_640.jpg",
    "Chinese": "https://pixabay.com/get/g0f426a8097f49af2ff81a115ed389df9339539382b6398b21a208f6ae7b478b0c7ef4113826eb836125a41edbc63cfa54fd22d20592c17d9254d79ba5d7ca2f7_640.jpg",
    "Sandwich": "https://pixabay.com/get/gbc8ff92b9450db997c449cfee48e6bd7096fd6e64638b16dfb5a2e26d96a48ddd84f2f380ac02d8df26aed2731192bbecf4892f1826c8bcd0d574bf60d92c5ea_640.jpg",
    "Omelettes": "https://pixabay.com/get/gdc6ce6c62afd43cc04a3fb93ab68b760de0ec09026952565f13c86f3af456316fec7fe06d55e815d1d31b39c99489af7fb20e62f1a5c6f24a0d2aa57951fa82d_640.jpg",
    "Maggi": "https://pixabay.com/get/g8e7df6483818d71bfebe715c31590f4d0519b662798ae850e25cbcf9ef1f4d3afc73946a9960d9bf28af201454d849f6a5fb5e199c22de974aa763ed457a3255_640.jpg"
  };

  /**
   * COMPLETE RESTAURANT MENU DATASET WITH PRE-SELECTED PEXELS IMAGES
   * Every item has its own unique, consistent, high-quality Pexels image URL.
   * Search queries were generated during development based on the descriptive prepared-food rules.
   */
  const MENU_ITEMS = [
    // ------------------ FRESH JUICE ------------------
    { id: 'fj-1', name: 'Orange Juice', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Freshly squeezed sweet orange juice packed with Vitamin C', searchQuery: 'fresh squeezed orange juice in glass cafe photography', img: 'https://images.pexels.com/photos/14454426/pexels-photo-14454426.jpeg' },
    { id: 'fj-3', name: 'Pure Orange', category: 'Fresh Juice', price: 100, isVeg: true, desc: '100% premium rich unmixed citrus orange juice extra thick', searchQuery: 'pure orange juice in glass jar cafe photography', img: 'https://images.pexels.com/photos/18888824/pexels-photo-18888824.jpeg' },
    { id: 'fj-4', name: 'Mosambi', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Sweet lime fresh juice squeezed to chilled perfection', searchQuery: 'sweet lime juice in glass cafe photography', img: 'https://images.pexels.com/photos/17612823/pexels-photo-17612823.jpeg' },
    { id: 'fj-5', name: 'Pure Musambi', category: 'Fresh Juice', price: 100, isVeg: true, desc: '100% concentrated sweet lime juice with zero added water', searchQuery: 'musambi sweet lime juice in glass cafe photography', img: 'https://images.pexels.com/photos/17612835/pexels-photo-17612835.jpeg' },
    { id: 'fj-6', name: 'Pomegranate (Anar)', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Rich ruby red fresh pomegranate seed nectar blend', searchQuery: 'pomegranate juice in glass cafe photography', img: 'https://images.pexels.com/photos/7656393/pexels-photo-7656393.jpeg' },
    { id: 'fj-7', name: 'Apple Juice', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Crisp sweet freshly pressed red apple juice', searchQuery: 'fresh apple juice in glass cafe photography', img: 'https://media.istockphoto.com/id/133962283/photo/milk-glass-and-fresh-apples.jpg?b=1&s=612x612&w=0&k=20&c=kmNO2ZGQx_I19lhYo68LQvef8xxY0beOAe2ut1J2CHg=' },
    { id: 'fj-8', name: 'Pineapple', category: 'Fresh Juice', price: 50, isVeg: true, desc: 'Tangy tropical fresh pineapple juice chilled', searchQuery: 'pineapple juice in glass cafe photography', img: 'https://images.pexels.com/photos/4195528/pexels-photo-4195528.jpeg' },
    { id: 'fj-9', name: 'Grape Juice', category: 'Fresh Juice', price: 50, isVeg: true, desc: 'Deep black grape sweet refreshing fruit drink', searchQuery: 'black grape juice in glass cafe photography', img: 'https://media.istockphoto.com/id/171252820/photo/grape-juice.jpg?b=1&s=612x612&w=0&k=20&c=6ghUU7mC4DrWrZlcg1JFLmVbe9K2zRsSTcNVxIM_1u8=' },
    { id: 'fj-10', name: 'Green Grape', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Sweet tangy green seedless grape fresh juice', searchQuery: 'green grape juice in glass cafe photography', img: 'https://images.pexels.com/photos/31133903/pexels-photo-31133903.jpeg' },
    { id: 'fj-11', name: 'Muskmelon', category: 'Fresh Juice', price: 50, isVeg: true, desc: 'Chilled sweet cantaloupe muskmelon thick juice', searchQuery: 'muskmelon juice in glass cafe photography', img: 'https://images.pexels.com/photos/8146360/pexels-photo-8146360.jpeg' },
    { id: 'fj-12', name: 'Watermelon', category: 'Fresh Juice', price: 45, isVeg: true, desc: 'Cool hydrating red watermelon splash juice', searchQuery: 'fresh watermelon juice in glass cafe photography', img: 'https://images.pexels.com/photos/12932797/pexels-photo-12932797.jpeg' },
    { id: 'fj-13', name: 'Watermelon Special', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Watermelon juice loaded with crunchy fresh fruit chunks', searchQuery: 'watermelon juice mocktail in glass cafe photography', img: 'https://images.pexels.com/photos/18142607/pexels-photo-18142607.jpeg' },
    { id: 'fj-14', name: 'Chikku (Sapota)', category: 'Fresh Juice', price: 50, isVeg: true, desc: 'Creamy sweet sapota fruit blended refreshingly', searchQuery: 'chikku sapota milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/35532836/pexels-photo-35532836.jpeg' },
    { id: 'fj-15', name: 'Mango Juice', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Rich mango pulp blended into a sweet golden juice', searchQuery: 'mango juice in glass cafe photography', img: 'https://images.pexels.com/photos/5817621/pexels-photo-5817621.jpeg' },
    { id: 'fj-16', name: 'Papaya', category: 'Fresh Juice', price: 50, isVeg: true, desc: 'Nutritious smooth papaya juice freshly made', searchQuery: 'papaya juice in glass cafe photography', img: 'https://media.istockphoto.com/id/827242864/photo/papaya-smoothie-glass-isolated-on-white-background.jpg?b=1&s=612x612&w=0&k=20&c=KufJgxrkOD2ghsgBVTlFn95AJo90G83qr4lF0kIyRtU=' },
    { id: 'fj-17', name: 'Athi (Fig Juice)', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Healthy fig fruit nectar with natural sweetness', searchQuery: 'fig smoothie juice in glass cafe photography', img: 'https://images.pexels.com/photos/19069897/pexels-photo-19069897.jpeg' },
    { id: 'fj-18', name: 'Dragon Fruit', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Exotic bright magenta dragon fruit smoothie juice', searchQuery: 'dragon fruit smoothie in glass cafe photography', img: 'https://images.pexels.com/photos/34375012/pexels-photo-34375012.jpeg' },
    { id: 'fj-19', name: 'Banana Juice', category: 'Fresh Juice', price: 50, isVeg: true, desc: 'Sweet yellow banana blended with chilled water & mint', searchQuery: 'banana juice in glass cafe photography', img: 'https://images.pexels.com/photos/18142614/pexels-photo-18142614.jpeg' },
    { id: 'fj-20', name: 'Red Banana Juice', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Rare sweet red banana fruit juice high in antioxidants', searchQuery: 'red banana milkshake drink cafe photography', img: 'https://images.pexels.com/photos/12413145/pexels-photo-12413145.jpeg' },
    { id: 'fj-21', name: 'Butter Fruit Juice', category: 'Fresh Juice', price: 60, isVeg: true, desc: 'Rich avocado butter fruit velvet smooth juice', searchQuery: 'avocado butter fruit juice in glass cafe photography', img: 'https://images.pexels.com/photos/14537765/pexels-photo-14537765.jpeg' },

    // ------------------ LEMON ITEMS ------------------
    { id: 'li-1', name: 'Fresh Lime', category: 'Lemon Items', price: 25, isVeg: true, desc: 'Classic sweet & sour fresh lime cooler', searchQuery: 'fresh lime juice in glass cafe photography', img: 'https://images.pexels.com/photos/36860546/pexels-photo-36860546.jpeg' },
    { id: 'li-2', name: 'Mint Lime', category: 'Lemon Items', price: 30, isVeg: true, desc: 'Freshly squeezed lime infused with hand-crushed mint leaves', searchQuery: 'mint lime soda in glass cafe photography', img: 'https://images.pexels.com/photos/38445749/pexels-photo-38445749.jpeg' },
    { id: 'li-3', name: 'Pineapple Lime', category: 'Lemon Items', price: 30, isVeg: true, desc: 'Tropical pineapple meets zesty lime juice', searchQuery: 'pineapple lime soda in glass cafe photography', img: 'https://images.pexels.com/photos/8230027/pexels-photo-8230027.jpeg' },
    { id: 'li-4', name: 'Grape Lime', category: 'Lemon Items', price: 30, isVeg: true, desc: 'Grape nectar with a twist of fresh lemon', searchQuery: 'grape lime drink in glass cafe photography', img: 'https://media.istockphoto.com/id/486597362/photo/lime-and-grapes-juice-closeup.jpg?b=1&s=612x612&w=0&k=20&c=cl2hFOQE2D4nW13pcH8S44xsRVQMkwmx5-DizPM0sYs=' },
    { id: 'li-5', name: 'Orange Lime', category: 'Lemon Items', price: 40, isVeg: true, desc: 'Sweet orange juice combined with citrus lemon splash', searchQuery: 'orange lime soda in glass cafe photography', img: 'https://images.pexels.com/photos/27626316/pexels-photo-27626316.jpeg' },
    { id: 'li-6', name: 'Ginger Lime', category: 'Lemon Items', price: 30, isVeg: true, desc: 'Tangy lemon juice infused with freshly crushed ginger', searchQuery: 'ginger lime mocktail in glass cafe photography', img: 'https://images.pexels.com/photos/12018245/pexels-photo-12018245.jpeg' },
    { id: 'li-7', name: 'Lime Sharbat', category: 'Lemon Items', price: 35, isVeg: true, desc: 'Traditional South Indian sweet Nannari lime sharbat', searchQuery: 'lime sharbat mocktail in glass cafe photography', img: 'https://images.pexels.com/photos/36268523/pexels-photo-36268523.jpeg' },
    { id: 'li-8', name: 'Ice Lime', category: 'Lemon Items', price: 40, isVeg: true, desc: 'Chilled crushed ice lime mocktail punch', searchQuery: 'ice lime drink in glass cafe photography', img: 'https://images.pexels.com/photos/16970621/pexels-photo-16970621.jpeg' },
    { id: 'li-9', name: 'Cola Lime', category: 'Lemon Items', price: 40, isVeg: true, desc: 'Fizzy cola with a squeezed splash of fresh lime', searchQuery: 'cola drink with lime slice cafe photography', img: 'https://images.pexels.com/photos/33221988/pexels-photo-33221988.jpeg' },
    { id: 'li-10', name: 'Ice Mint Lime', category: 'Lemon Items', price: 40, isVeg: true, desc: 'Extra cold crushed ice mint lime mocktail', searchQuery: 'cold mint lime soda mocktail in glass cafe photography', img: 'https://images.pexels.com/photos/30591641/pexels-photo-30591641.jpeg' },
    { id: 'li-11', name: 'Lime Cool Blast', category: 'Lemon Items', price: 50, isVeg: true, desc: 'House special layered lime mocktail blast', searchQuery: 'lime cool blast drink in glass cafe photography', img: 'https://images.pexels.com/photos/37515885/pexels-photo-37515885.jpeg' },
    { id: 'li-12', name: 'Lime Soda (Sweet)', category: 'Lemon Items', price: 30, isVeg: true, desc: 'Fizzy sparkling sweet lemon soda drink', searchQuery: 'sweet lime soda in glass cafe photography', img: 'https://images.pexels.com/photos/4045205/pexels-photo-4045205.jpeg' },
    { id: 'li-13', name: 'Lime Soda (Salt)', category: 'Lemon Items', price: 25, isVeg: true, desc: 'Refreshing salted fizzy lime soda', searchQuery: 'salted lime soda in glass cafe photography', img: 'https://images.pexels.com/photos/9996446/pexels-photo-9996446.jpeg' },
    { id: 'li-14', name: 'Mint Lime Soda', category: 'Lemon Items', price: 35, isVeg: true, desc: 'Sparkling soda with fresh lime & crushed mint leaves', searchQuery: 'mint lime soda in glass cafe photography', img: 'https://images.pexels.com/photos/36268521/pexels-photo-36268521.jpeg' },
    { id: 'li-15', name: 'Chilli Lime Soda', category: 'Lemon Items', price: 35, isVeg: true, desc: 'Spicy green chilli slit infused in salted lime soda', searchQuery: 'chilli lime soda in glass cafe photography', img: 'https://images.pexels.com/photos/34222954/pexels-photo-34222954.jpeg' },
    { id: 'li-16', name: 'Pepper Masala Soda', category: 'Lemon Items', price: 35, isVeg: true, desc: 'Black pepper & chat masala spiced fizzy soda', searchQuery: 'pepper masala soda in glass cafe photography', img: 'https://images.pexels.com/photos/37380520/pexels-photo-37380520.jpeg' },
    { id: 'li-17', name: 'Sharbat Soda', category: 'Lemon Items', price: 35, isVeg: true, desc: 'Sweet Nannari syrup mixed with fizzy soda', searchQuery: 'sharbat soda in glass cafe photography', img: 'https://media.istockphoto.com/id/1353187081/photo/fresh-red-syrup-with-basil-mix.jpg?b=1&s=612x612&w=0&k=20&c=14E8rLI2vPMHSOTKTcO2bHDW3Hyr2crCzhBpqKjiq58=' },
    { id: 'li-18', name: 'SPL Lime Juice', category: 'Lemon Items', price: 50, isVeg: true, desc: 'Signature double layered special lime drink with basil seeds', searchQuery: 'special lime juice in glass cafe photography', img: 'https://images.pexels.com/photos/17612810/pexels-photo-17612810.jpeg' },

    // ------------------ MILKSHAKES ------------------
    { id: 'ms-1', name: 'Chocolate Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Rich creamy cocoa chocolate thickshake with chocolate drizzle', searchQuery: 'chocolate milkshake in tall glass cafe photography', img: 'https://images.pexels.com/photos/18142621/pexels-photo-18142621.jpeg' },
    { id: 'ms-2', name: 'Oreo Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Crunchy Oreo cookies blended into thick vanilla ice cream', searchQuery: 'oreo milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/17429505/pexels-photo-17429505.jpeg' },
    { id: 'ms-3', name: 'Kit Kat Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Crispy Kit Kat chocolate bar blended thick milkshake', searchQuery: 'kit kat milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/11381485/pexels-photo-11381485.jpeg' },
    { id: 'ms-4', name: 'Dates Milkshake', category: 'Milkshakes', price: 90, isVeg: true, desc: 'Healthy rich date palm milk shake naturally sweetened', searchQuery: 'dates milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/35680954/pexels-photo-35680954.jpeg' },
    { id: 'ms-5', name: 'Chikku Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Creamy sapota fruit blended with chilled whole milk', searchQuery: 'chikku sapota milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/28525197/pexels-photo-28525197.jpeg' },
    { id: 'ms-6', name: 'Mango Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Alphonso mango pulp blended with rich vanilla ice cream', searchQuery: 'mango milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/32647253/pexels-photo-32647253.jpeg' },
    { id: 'ms-7', name: 'Apple Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Fresh red apple blended with chilled sweetened milk', searchQuery: 'apple milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/18142619/pexels-photo-18142619.jpeg' },
    { id: 'ms-8', name: 'Banana Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Classic thick banana milk shake with honey notes', searchQuery: 'banana milkshake in glass cafe photography', img: 'https://media.istockphoto.com/id/175454090/photo/banana-smoothie.jpg?b=1&s=612x612&w=0&k=20&c=J0r6al7en09ifMwKTjmGozj_b1LUMlfmKPss0G0K-Vs=' },
    { id: 'ms-9', name: 'Pomegranate Milkshake', category: 'Milkshakes', price: 90, isVeg: true, desc: 'Pomegranate juice whipped into creamy milk shake', searchQuery: 'pomegranate milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/14333988/pexels-photo-14333988.jpeg' },
    { id: 'ms-10', name: 'Athi (fig) Milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Dry fig fruit blended with creamy milk & nuts', searchQuery: 'fig milkshake in glass cafe photography', img: 'https://media.istockphoto.com/id/2175043143/photo/fig-smoothie-with-mint-and-honey-served-in-jar-isolated-on-wooden-board-closeup-side-view-of.jpg?b=1&s=612x612&w=0&k=20&c=8H2FLWIi2JbKJecsN1ebgVBx7c73if6shthxXhznlAw=' },
    { id: 'ms-11', name: 'Strawberry Milkshake', category: 'Milkshakes', price: 90, isVeg: true, desc: 'Pink strawberry ice cream thick shake topped with syrup', searchQuery: 'strawberry milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/10066812/pexels-photo-10066812.jpeg' },
    { id: 'ms-12', name: 'Butter fruit milkshake', category: 'Milkshakes', price: 80, isVeg: true, desc: 'Creamy avocado thick milk shake rich & smooth', searchQuery: 'avocado milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/32972549/pexels-photo-32972549.jpeg' },
    { id: 'ms-13', name: 'Rose milk', category: 'Milkshakes', price: 50, isVeg: true, desc: 'Chilled aromatic fragrant rose syrup milk', searchQuery: 'rose milk drink in glass cafe photography', img: 'https://images.pexels.com/photos/31540614/pexels-photo-31540614.jpeg' },

    // ------------------ CHILL OUT ITEMS ------------------
    { id: 'co-1', name: 'Mango Magic', category: 'Chill Out', price: 90, isVeg: true, desc: 'Mango milkshake loaded with ice cream scoop & dry fruits', searchQuery: 'mango milkshake with vanilla ice cream scoop cafe photography', img: 'https://images.pexels.com/photos/8813997/pexels-photo-8813997.jpeg' },
    { id: 'co-2', name: 'Banana Chocolate', category: 'Chill Out', price: 80, isVeg: true, desc: 'Banana shake infused with rich dark chocolate fudge', searchQuery: 'banana chocolate milkshake in glass cafe photography', img: 'https://images.pexels.com/photos/34035510/pexels-photo-34035510.jpeg' },
    { id: 'co-3', name: 'A B C  SPL juice', category: 'Chill Out', price: 70, isVeg: true, desc: 'Apple, Beetroot & Carrot healthy detox power juice', searchQuery: 'beetroot carrot apple juice in glass cafe photography', img: 'https://images.pexels.com/photos/30635730/pexels-photo-30635730.jpeg' },
    { id: 'co-4', name: 'Choco salala', category: 'Chill Out', price: 100, isVeg: true, desc: 'Signature chocolate overload shake with brownie & nuts', searchQuery: 'chocolate loaded shake with ice cream cafe photography', img: 'https://5.imimg.com/data5/SELLER/Default/2024/3/398461346/OF/JM/PE/128728173/choco-cream-fills-500x500.jpg' },
    { id: 'co-5', name: 'Cold coffee', category: 'Chill Out', price: 70, isVeg: true, desc: 'Rich brewed espresso blended with ice cream & chocolate', searchQuery: 'cold coffee in glass cafe photography', img: 'https://images.pexels.com/photos/18142624/pexels-photo-18142624.jpeg' },
    { id: 'co-6', name: 'Cold boost', category: 'Chill Out', price: 70, isVeg: true, desc: 'Chilled chocolate malt Boost drink with ice cream', searchQuery: 'cold boost drink in glass cafe photography', img: 'https://images.pexels.com/photos/18142625/pexels-photo-18142625.jpeg' },
    { id: 'co-7', name: 'Cold Horlicks', category: 'Chill Out', price: 70, isVeg: true, desc: 'Creamy chilled malt Horlicks milk shake', searchQuery: 'cold horlicks drink in glass cafe photography', img: 'https://images.pexels.com/photos/7821667/pexels-photo-7821667.jpeg' },
    { id: 'co-8', name: 'Dry fruit mix (mappilai mix SPL)', category: 'Chill Out', price: 100, isVeg: true, desc: 'House special rich dry fruit nut shake loaded with almonds & cashews', searchQuery: 'rich dry fruit nut milkshake cafe photography', img: 'https://images.pexels.com/photos/14122549/pexels-photo-14122549.jpeg' },
    { id: 'co-9', name: 'Choco chikku', category: 'Chill Out', price: 80, isVeg: true, desc: 'Sapota fruit blended with chocolate drizzle', searchQuery: 'chocolate chikku milkshake in glass cafe photography', img: 'https://static.toiimg.com/thumb/56167903.cms?imgsize=249935&width=800&height=800' },

    // ------------------ CUT FRUITS ------------------
    { id: 'cf-1', name: 'Pappaya', category: 'Cut Fruits', price: 60, isVeg: true, desc: 'Fresh sweet ripe papaya slices bowl', searchQuery: 'sliced papaya cut fruit restaurant food photography', img: 'https://images.pexels.com/photos/4113807/pexels-photo-4113807.jpeg' },
    { id: 'cf-2', name: 'Watermelon', category: 'Cut Fruits', price: 60, isVeg: true, desc: 'Chilled fresh red watermelon cubes bowl', searchQuery: 'watermelon cut fruit restaurant food photography', img: 'https://images.pexels.com/photos/12932797/pexels-photo-12932797.jpeg' },
    { id: 'cf-3', name: 'Pineapple', category: 'Cut Fruits', price: 60, isVeg: true, desc: 'Juicy yellow pineapple slice chunks', searchQuery: 'pineapple cut fruit restaurant food photography', img: 'https://images.pexels.com/photos/4195528/pexels-photo-4195528.jpeg' },
    { id: 'cf-4', name: 'Apple', category: 'Cut Fruits', price: 70, isVeg: true, desc: 'Crisp sliced red apple fruit bowl', searchQuery: 'apple cut fruit restaurant food photography', img: 'https://images.pexels.com/photos/36656563/pexels-photo-36656563.jpeg' },
    { id: 'cf-5', name: 'Mango', category: 'Cut Fruits', price: 60, isVeg: true, desc: 'Fresh ripe mango slices bowl', searchQuery: 'mango cut fruit restaurant food photography', img: 'https://images.pexels.com/photos/4023132/pexels-photo-4023132.jpeg' },
    { id: 'cf-6', name: 'Fruit mix', category: 'Cut Fruits', price: 80, isVeg: true, desc: 'Assorted seasonal fresh cut fruits bowl', searchQuery: 'fruit mix restaurant food photography', img: 'https://media.istockphoto.com/id/177755110/photo/mixed-fruit-salad-in-a-white-square-bowl.jpg?b=1&s=612x612&w=0&k=20&c=qDzo19ffDRo4lF7y0QZdB5mJgCU4yS7ffeYRcKm7NQk=' },

    // ------------------ FALOODA ------------------
    { id: 'fa-1', name: 'Royal falooda', category: 'Falooda', price: 80, isVeg: true, desc: 'Basil seeds, vermicelli, rose syrup, jelly & vanilla ice cream', searchQuery: 'royal falooda dessert with ice cream rose syrup photography', img: 'https://images.pexels.com/photos/18646641/pexels-photo-18646641.jpeg' },
    { id: 'fa-2', name: 'SPL. falooda', category: 'Falooda', price: 120, isVeg: true, desc: 'Double scoop ice cream falooda with dry fruits & nuts', searchQuery: 'royal falooda dessert with ice cream rose syrup photography', img: 'https://images.pexels.com/photos/18646637/pexels-photo-18646637.jpeg' },
    { id: 'fa-3', name: 'Fruit salad (with icecream)', category: 'Falooda', price: 80, isVeg: true, desc: 'Fresh cut fruit bowl topped with rich vanilla ice cream scoop', searchQuery: 'fruit salad with vanilla ice cream scoop dessert photography', img: 'https://www.spicebangla.com/wp-content/uploads/2024/05/Fruit-cream-Recipe-1.jpg' },

    // ------------------ LASSI ------------------
    { id: 'la-1', name: 'Sweet lassi', category: 'Lassi', price: 40, isVeg: true, desc: 'Traditional sweet creamy thick yogurt drink', searchQuery: 'sweet lassi in glass cafe photography', img: 'https://images.pexels.com/photos/18142603/pexels-photo-18142603.jpeg' },
    { id: 'la-2', name: 'Salt lassi', category: 'Lassi', price: 35, isVeg: true, desc: 'Refreshing salted spiced buttermilk lassi', searchQuery: 'salted lassi in glass cafe photography', img: 'https://images.pexels.com/photos/20689315/pexels-photo-20689315.jpeg' },
    { id: 'la-3', name: 'Rose lassi', category: 'Lassi', price: 40, isVeg: true, desc: 'Fragrant rose syrup infused sweet yogurt lassi', searchQuery: 'rose lassi pink yogurt drink in glass cafe photography', img: 'https://images.pexels.com/photos/8917283/pexels-photo-8917283.jpeg' },
    { id: 'la-4', name: 'Choco lassi', category: 'Lassi', price: 50, isVeg: true, desc: 'Sweet lassi blended with chocolate syrup', searchQuery: 'chocolate lassi in glass cafe photography', img: 'https://images.pexels.com/photos/4475024/pexels-photo-4475024.jpeg' },
    { id: 'la-5', name: 'Salt ginger chilli lassi', category: 'Lassi', price: 50, isVeg: true, desc: 'Spiced salted lassi with crushed green chilli & ginger', searchQuery: 'spiced ginger chilli lassi in glass cafe photography', img: 'https://images.pexels.com/photos/18142611/pexels-photo-18142611.jpeg' },

    // ------------------ FRIED RICE ------------------
    { id: 'fr-1', name: 'Chicken fried rice', category: 'Fried Rice', price: 130, isVeg: false, desc: 'Wok tossed rice with tender chicken, egg, veggies & spices', searchQuery: 'chicken fried rice restaurant food photography', img: 'https://images.pexels.com/photos/10219670/pexels-photo-10219670.jpeg' },
    { id: 'fr-2', name: 'Egg fried rice', category: 'Fried Rice', price: 100, isVeg: false, desc: 'Wok tossed rice with fluffy eggs & garden veggies', searchQuery: 'egg fried rice restaurant food photography', img: 'https://images.pexels.com/photos/8992927/pexels-photo-8992927.jpeg' },
    { id: 'fr-3', name: 'Paneer fried rice', category: 'Fried Rice', price: 140, isVeg: true, desc: 'Paneer cottage cheese cubes tossed with fried rice & spices', searchQuery: 'paneer fried rice restaurant food photography', img: 'https://media.istockphoto.com/id/1292617686/photo/healthy-and-tasty-paneer-fried-rice-made-of-rice-mixed-veggies-and-paneer-served-in-bowl-over.jpg?b=1&s=612x612&w=0&k=20&c=lzklH7jCe6TR-EZnB-y2NftaB8yK2aGozFJunPjXNeE=' },
    { id: 'fr-4', name: 'Mushroom fried rice', category: 'Fried Rice', price: 130, isVeg: true, desc: 'Button mushrooms wok tossed with fried rice & herbs', searchQuery: 'mushroom fried rice restaurant food photography', img: 'https://shwetainthekitchen.com/wp-content/uploads/2020/12/Spicy-Mushroom-Fried-Rice.jpg' },
    { id: 'fr-5', name: 'Veg fried rice', category: 'Fried Rice', price: 100, isVeg: true, desc: 'Classic wok tossed mix vegetable fried rice', searchQuery: 'vegetable fried rice restaurant food photography', img: 'https://images.pexels.com/photos/35071826/pexels-photo-35071826.jpeg' },

    // ------------------ SCHEZWAN ITEMS ------------------
    { id: 'sz-1', name: 'Schezwan chicken fried rice', category: 'Schezwan', price: 140, isVeg: false, desc: 'Spicy Schezwan chilli garlic sauce tossed chicken rice', searchQuery: 'spicy schezwan chicken fried rice restaurant food photography', img: 'https://images.pexels.com/photos/34613243/pexels-photo-34613243.jpeg' },
    { id: 'sz-2', name: 'Schezwan egg fried rice', category: 'Schezwan', price: 120, isVeg: false, desc: 'Fiery Schezwan sauce wok tossed egg rice', searchQuery: 'spicy schezwan egg fried rice restaurant food photography', img: 'https://images.pexels.com/photos/32845321/pexels-photo-32845321.jpeg' },
    { id: 'sz-3', name: 'Schezwan panner fried rice', category: 'Schezwan', price: 150, isVeg: true, desc: 'Paneer cubes tossed in spicy red Schezwan fried rice', searchQuery: 'spicy schezwan paneer fried rice restaurant food photography', img: 'https://images.pexels.com/photos/29631417/pexels-photo-29631417.jpeg' },
    { id: 'sz-4', name: 'Schezwan  mushroom fried rice', category: 'Schezwan', price: 140, isVeg: true, desc: 'Fresh mushrooms in fiery red Schezwan wok rice', searchQuery: 'spicy schezwan mushroom fried rice restaurant food photography', img: 'https://www.whiskaffair.com/wp-content/uploads/2025/02/Schezwan-Paneer-Fried-Rice-2-3.jpg' },

    // ------------------ NOODLES ------------------
    { id: 'nd-1', name: 'Chicken noodles', category: 'Noodles', price: 130, isVeg: false, desc: 'Stir fried noodles tossed with shredded chicken & veggies', searchQuery: 'chicken noodles restaurant food photography', img: 'https://images.pexels.com/photos/8983416/pexels-photo-8983416.jpeg' },
    { id: 'nd-2', name: 'Egg noodles', category: 'Noodles', price: 120, isVeg: false, desc: 'Wok tossed Hakka noodles with egg & vegetables', searchQuery: 'egg noodles restaurant food photography', img: 'https://images.pexels.com/photos/37165674/pexels-photo-37165674.jpeg' },
    { id: 'nd-3', name: 'Panner noodles', category: 'Noodles', price: 150, isVeg: true, desc: 'Soft paneer cottage cheese cooked with stir fried noodles', searchQuery: 'paneer noodles restaurant food photography', img: 'https://images.pexels.com/photos/36771456/pexels-photo-36771456.jpeg' },
    { id: 'nd-4', name: 'Mushroom noodles', category: 'Noodles', price: 130, isVeg: true, desc: 'Savory mushrooms wok tossed with Hakka noodles', searchQuery: 'mushroom noodles restaurant food photography', img: 'https://www.recipetineats.com/tachyon/2019/03/Mushroom-Ramen-Noodles_3.jpg' },
    { id: 'nd-5', name: 'Schezwan chicken noodles', category: 'Noodles', price: 140, isVeg: false, desc: 'Fiery Schezwan chilli pepper noodles with chicken', searchQuery: 'spicy schezwan chicken noodles restaurant food photography', img: 'https://images.pexels.com/photos/19264281/pexels-photo-19264281.jpeg' },
    { id: 'nd-6', name: 'Schezwan panner noodles', category: 'Noodles', price: 160, isVeg: true, desc: 'Spicy red Schezwan sauce noodles with paneer', searchQuery: 'spicy schezwan paneer noodles restaurant food photography', img: 'https://cdn.uengage.io/uploads/6241/image-1514-1775238511.png' },
    { id: 'nd-7', name: 'Schezwan egg noodles', category: 'Noodles', price: 130, isVeg: false, desc: 'Spicy Schezwan pepper noodles tossed with egg', searchQuery: 'spicy schezwan egg noodles restaurant food photography', img: 'https://bitesofindiaevan.com/wp-content/uploads/2024/11/Egg-schezwan-hakka-noodles.png' },

    // ------------------ CHINESE ITEMS ------------------
    { id: 'cn-1', name: 'Chilli chicken', category: 'Chinese', price: 150, isVeg: false, desc: 'Crispy fried chicken tossed in spicy chilli garlic soy gravy', searchQuery: 'chilli chicken restaurant food photography', img: 'https://images.pexels.com/photos/7353388/pexels-photo-7353388.jpeg' },
    { id: 'cn-2', name: 'Pepper chickan', category: 'Chinese', price: 160, isVeg: false, desc: 'Black pepper dry fried chicken tossed with curry leaves', searchQuery: 'pepper chicken restaurant food photography', img: 'https://images.pexels.com/photos/29631426/pexels-photo-29631426.jpeg' },
    { id: 'cn-3', name: 'Garlic chicken', category: 'Chinese', price: 160, isVeg: false, desc: 'Tender chicken pieces sautéed in aromatic garlic sauce', searchQuery: 'garlic chicken restaurant food photography', img: 'https://images.pexels.com/photos/33869805/pexels-photo-33869805.jpeg' },
    { id: 'cn-4', name: 'Chicken chukka', category: 'Chinese', price: 170, isVeg: false, desc: 'South Indian style spicy pan roasted chicken dry fry', searchQuery: 'chicken chukka dry roast restaurant food photography', img: 'https://images.pexels.com/photos/35066816/pexels-photo-35066816.jpeg' },
    { id: 'cn-5', name: 'Chicken Manchurian', category: 'Chinese', price: 170, isVeg: false, desc: 'Crispy chicken dumplings tossed in Manchurian garlic sauce', searchQuery: 'chicken manchurian restaurant food photography', img: 'https://images.pexels.com/photos/35071822/pexels-photo-35071822.jpeg' },
    { id: 'cn-6', name: 'Chicken 65', category: 'Chinese', price: 160, isVeg: false, desc: 'Deep fried spicy red chicken 65 snack bite', searchQuery: 'chicken 65 restaurant food photography', img: 'https://images.pexels.com/photos/7353388/pexels-photo-7353388.jpeg' },
    { id: 'cn-7', name: 'Chilli paneer', category: 'Chinese', price: 170, isVeg: true, desc: 'Paneer cubes tossed with capsicum, onion & chilli sauce', searchQuery: 'chilli paneer restaurant food photography', img: 'https://images.pexels.com/photos/29631468/pexels-photo-29631468.jpeg' },
    { id: 'cn-8', name: 'Chilli mushroom', category: 'Chinese', price: 150, isVeg: true, desc: 'Crispy button mushrooms in spicy Indo-Chinese chilli sauce', searchQuery: 'chilli mushroom restaurant food photography', img: 'https://images.pexels.com/photos/29631426/pexels-photo-29631426.jpeg' },
    { id: 'cn-9', name: 'Paneer 65', category: 'Chinese', price: 180, isVeg: true, desc: 'Crispy fried paneer 65 with green chillies & herbs', searchQuery: 'paneer 65 restaurant food photography', img: 'https://media.istockphoto.com/id/490665202/photo/indian-food.jpg?b=1&s=612x612&w=0&k=20&c=rWgiS-LgYnrzxvIVw50fpwjmgO-aw1UdBHYrr5_wOwo=' },

    // ------------------ SANDWICH ------------------
    { id: 'sw-1', name: 'Veg sandwich', category: 'Sandwich', price: 50, isVeg: true, desc: 'Fresh cucumber, tomato & delicious spread grilled sandwich', searchQuery: 'veg sandwich restaurant food photography', img: 'https://images.pexels.com/photos/29747752/pexels-photo-29747752.jpeg' },
    { id: 'sw-2', name: 'Egg sandwich', category: 'Sandwich', price: 60, isVeg: false, desc: 'Fluffy egg filling with mayo & crisp veggies toasted', searchQuery: 'egg sandwich restaurant food photography', img: 'https://images.pexels.com/photos/33214512/pexels-photo-33214512.jpeg' },
    { id: 'sw-3', name: 'Chicken sandwich', category: 'Sandwich', price: 70, isVeg: false, desc: 'Shredded roasted chicken with mayo & veggies in grilled bread', searchQuery: 'chicken sandwich restaurant food photography', img: 'https://media.istockphoto.com/id/1085139228/photo/paneer-tikka-sandwich-is-a-popular-indian-version-of-sandwich-using-cottage-cheese-curry-with.jpg?b=1&s=612x612&w=0&k=20&c=x_cVXFueQtvDhTYzN1pPVu8tTR9y6gY5sJBgZxv0ov0=' },
    { id: 'sw-4', name: 'Egg chicken mix sandwich', category: 'Sandwich', price: 90, isVeg: false, desc: 'Double club filling of spiced chicken & egg mixture', searchQuery: 'chicken egg club sandwich restaurant food photography', img: 'https://theyummydelights.com/wp-content/uploads/2025/07/shredded-chicken-sandwich-1.jpg' },
    { id: 'sw-5', name: 'Cheese sandwich', category: 'Sandwich', price: 70, isVeg: true, desc: 'Gooey melted mozzarella cheese with herbs grilled sandwich', searchQuery: 'grilled cheese sandwich restaurant food photography', img: 'https://images.pexels.com/photos/31150260/pexels-photo-31150260.jpeg' },
    { id: 'sw-6', name: 'Chicken cheese sandwich', category: 'Sandwich', price: 90, isVeg: false, desc: 'Juicy chicken filling overloaded with extra melted cheese', searchQuery: 'chicken cheese sandwich restaurant food photography', img: 'https://i.ytimg.com/vi/kNLtIP-_xBs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCsSSIfMJkK87uSoUO3u42iF5W4Wg' },
    { id: 'sw-7', name: 'Egg cheese sandwich', category: 'Sandwich', price: 80, isVeg: false, desc: 'Egg slice with melted cheddar cheese grilled toast', searchQuery: 'egg cheese sandwich restaurant food photography', img: 'https://media.istockphoto.com/id/1204382801/photo/chicken-cheese-sandwich-recipe-hotpot-by-arzoo.jpg?b=1&s=612x612&w=0&k=20&c=vZovjL5GavrqhEc_mF_f_eoskIWPH9cQRWESJKICjdw= ' },

    // ------------------ OMELETTES ------------------
    { id: 'om-1', name: 'Bread omlette', category: 'Omelettes', price: 50, isVeg: false, desc: 'Classic double egg omelette wrapped around toasted bread slices', searchQuery: 'fried bread omelette toast restaurant food photography', img: 'https://media.istockphoto.com/id/183029308/photo/breakfast-platter-with-omelette-toast-and-hash-browns.jpg?b=1&s=612x612&w=0&k=20&c=izNY9Em8OmfKZtUDzQJauGOmgkaZKSU2i2dV_ir_IQQ=' },
    { id: 'om-2', name: 'Cheese bread omlette', category: 'Omelettes', price: 70, isVeg: false, desc: 'Bread omelette stuffed with melted cheese slice', searchQuery: 'fried bread omelette toast restaurant food photography', img: 'https://img.youtube.com/vi/yGwFsf3KER8/maxresdefault.jpg' },
    { id: 'om-3', name: 'Chicken bread omlette', category: 'Omelettes', price: 70, isVeg: false, desc: 'Bread omelette stuffed with spicy shredded chicken', searchQuery: 'fried bread omelette toast restaurant food photography', img: 'https://i.ytimg.com/vi/xplwZ9ooQsc/maxresdefault.jpg' },
    { id: 'om-4', name: 'Chicken cheese bread omlette', category: 'Omelettes', price: 90, isVeg: false, desc: 'Chicken & cheese stuffed inside fluffy double egg bread omelette', searchQuery: 'fried bread omelette toast restaurant food photography', img: 'https://i.ytimg.com/vi/7o45daWslPI/maxresdefault.jpg' },
    { id: 'om-5', name: 'Sandwich bread omlette', category: 'Omelettes', price: 90, isVeg: false, desc: 'Triple layer club bread omelette sandwich', searchQuery: 'fried bread omelette toast restaurant food photography', img: 'https://indulgenteats.com/wp-content/uploads/2020/05/Indian-Bread-Omelette-Bacon-Egg-and-Cheese-French-Toast-Sandwich-Recipe-Cheese-Ooze-1020x765.jpg' },
    { id: 'om-6', name: 'Peri peri chicken bread omlette', category: 'Omelettes', price: 90, isVeg: false, desc: 'Spicy Peri Peri chicken stuffed inside bread omelette', searchQuery: 'fried bread omelette toast restaurant food photography', img: 'https://b2958125.smushcdn.com/2958125/wp-content/uploads/bread-omelette-recipe-1-5.jpg?lossy=1&strip=1&webp=1' },
    { id: 'om-7', name: 'SPL Bread omlette', category: 'Omelettes', price: 100, isVeg: false, desc: 'House special loaded bread omelette with chicken, cheese & herbs', searchQuery: 'fried bread omelette toast restaurant food photography', img: 'https://i.pinimg.com/474x/cd/8d/89/cd8d8927c7341fce18a2ced6bcf900e8.jpg' },
    { id: 'om-8', name: 'Boiled eggs  (3 egg)', category: 'Omelettes', price: 60, isVeg: false, desc: '3 hard boiled eggs sprinkled with black pepper salt', searchQuery: 'three boiled eggs served on plate', img: 'https://images.pexels.com/photos/38499709/pexels-photo-38499709.jpeg' },
    { id: 'om-9', name: 'Egg burji. (2 egg)', category: 'Omelettes', price: 40, isVeg: false, desc: 'Indian style scrambled egg bhurji with onion, chili & coriander', searchQuery: 'indian scrambled egg bhurji restaurant food photography', img: 'https://www.whiskaffair.com/wp-content/uploads/2020/07/Egg-Bhurji-2-3.jpg' },
    { id: 'om-10', name: 'Omlette (2 egg)', category: 'Omelettes', price: 40, isVeg: false, desc: 'Classic double egg fried omelette with green chillies & onions', searchQuery: 'double egg fried omelette plate restaurant food photography', img: 'https://i0.wp.com/mommyskitchenstory.com/wp-content/uploads/2023/09/Screenshot_20230926_174526_YouTube.jpg?fit=1024%2C1024&ssl=1' },
    { id: 'om-11', name: 'Half boile (1 egg)', category: 'Omelettes', price: 20, isVeg: false, desc: 'Sunny side up half boiled egg with pepper', searchQuery: 'sunny side up fried egg restaurant food photography', img: 'https://www.licious.in/blog/wp-content/uploads/2021/09/shutterstock_1054843277.jpg' },

    // ------------------ MAGGI NOODLES ------------------
    { id: 'mg-1', name: 'Plain Maggi', category: 'Maggi', price: 50, isVeg: true, desc: 'Classic comforting yellow Maggi noodles with special taste maker', searchQuery: 'prepared instant maggi noodles bowl food photography', img: 'https://boliya.in/wp-content/uploads/2025/05/18-3.png' },
    { id: 'mg-2', name: 'Veg maggi', category: 'Maggi', price: 60, isVeg: true, desc: 'Maggi noodles cooked with finely chopped carrots, peas & capsicum', searchQuery: 'prepared instant maggi noodles bowl food photography', img: 'https://images.pexels.com/photos/31109619/pexels-photo-31109619.jpeg' },
    { id: 'mg-3', name: 'Egg Maggi', category: 'Maggi', price: 60, isVeg: false, desc: 'Maggi noodles cooked with scrambled egg bhurji', searchQuery: 'prepared egg maggi noodles bowl food photography', img: 'https://www.licious.in/blog/wp-content/uploads/2020/12/Egg-Maggi-750x750.jpg' },
    { id: 'mg-4', name: 'Chicken maggi', category: 'Maggi', price: 70, isVeg: false, desc: 'Maggi noodles tossed with cooked shredded chicken', searchQuery: 'prepared chicken maggi noodles bowl food photography', img: 'https://www.maggi.lk/sites/default/files/styles/home_stage_944_531/public/srh_recipes/7c979378d75d81812f8540563da0e74c.jpg?h=4f5b30f1&itok=764JZNuT' },
    { id: 'mg-5', name: 'Maggi with half boile', category: 'Maggi', price: 70, isVeg: false, desc: 'Steaming Maggi noodles topped with a sunny side up half-boiled egg', searchQuery: 'maggi noodles with sunny side up egg', img: 'https://images.pexels.com/photos/32644591/pexels-photo-32644591.jpeg' },
    { id: 'mg-6', name: 'Veg cheese Maggi', category: 'Maggi', price: 70, isVeg: true, desc: 'Vegetable Maggi topped with melted gooey cheese', searchQuery: 'prepared cheese vegetable maggi noodles bowl food photography', img: 'https://www.whiskaffair.com/wp-content/uploads/2018/01/Cheese-Maggi-2-3-2.jpg' },
    { id: 'mg-7', name: 'Egg cheese Maggi', category: 'Maggi', price: 80, isVeg: false, desc: 'Egg Maggi noodles smothered in melted mozzarella cheese', searchQuery: 'prepared egg cheese maggi noodles bowl food photography', img: 'https://static.toiimg.com/photo/85893733.cms' },
    { id: 'mg-8', name: 'Chicken cheese Maggi', category: 'Maggi', price: 90, isVeg: false, desc: 'Shredded chicken Maggi noodles topped with melted cheese', searchQuery: 'prepared chicken cheese maggi noodles bowl food photography', img: 'https://b.zmtcdn.com/data/dish_photos/f55/1869764e24edf926beef86508b23df55.png' },
    { id: 'mg-9', name: 'SPL masala Maggi', category: 'Maggi', price: 100, isVeg: true, desc: 'Double masala spicy street style special loaded Maggi', searchQuery: 'prepared masala maggi noodles spicy', img: 'https://images.pexels.com/photos/5409014/pexels-photo-5409014.jpeg' },
    { id: 'mg-10', name: 'Green chilli Maggi', category: 'Maggi', price: 60, isVeg: true, desc: 'Spicy green chilli pepper infused Maggi noodles', searchQuery: 'prepared green chilli maggi noodles', img: 'https://images.pexels.com/photos/4635600/pexels-photo-4635600.jpeg' },
    { id: 'mg-11', name: 'Pepper masala Maggi', category: 'Maggi', price: 60, isVeg: true, desc: 'Black pepper & chat masala spiced hot Maggi', searchQuery: 'prepared pepper masala maggi noodles', img: 'https://images.pexels.com/photos/30506297/pexels-photo-30506297.jpeg' }
  ];

  // DOM Elements
  const menuContainer = document.getElementById('menuContainer');
  const chipsScrollContainer = document.getElementById('chipsScrollContainer');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const noResultsState = document.getElementById('noResultsState');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const heroCtaBtn = document.getElementById('heroCtaBtn');

  // Categories extraction
  const categories = ['All', ...new Set(MENU_ITEMS.map(item => item.category))];
  let activeCategory = 'All';
  let isManualScrolling = false;

  // Shared IntersectionObserver instance so we can re-attach after re-renders
  let scrollObserver = null;

  /**
   * Compute the actual sticky offset height (header + chips bar) at runtime
   */
  function getStickyOffset() {
    const header = document.getElementById('siteHeader');
    const chipsBar = document.getElementById('categoryChipsBar');
    return (header ? header.offsetHeight : 64) + (chipsBar ? chipsBar.offsetHeight : 44);
  }

  /**
   * Initialize App
   */
  function init() {
    renderCategoryChips();
    renderMenu(MENU_ITEMS);
    setupSearchListeners();
    setupScrollObserver();
    setupHeroCta();
  }

  /**
   * Render Category Chips Bar
   */
  function renderCategoryChips() {
    chipsScrollContainer.innerHTML = '';
    categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `chip-btn ${cat === activeCategory ? 'active' : ''}`;
      btn.setAttribute('data-category', cat);
      btn.setAttribute('type', 'button');

      const icon = CATEGORY_ICONS[cat] || '🍽️';
      btn.innerHTML = `<span class="chip-icon">${icon}</span> <span>${cat}</span>`;

      btn.addEventListener('click', () => onCategoryChipClick(cat, btn));
      chipsScrollContainer.appendChild(btn);
    });
  }

  /**
   * Category Chip Click Handler
   */
  function onCategoryChipClick(cat, chipElement) {
    activeCategory = cat;
    updateActiveChipUI(chipElement);

    // Clear search input if user taps a category
    if (searchInput.value.trim() !== '') {
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
    }

    if (cat === 'All') {
      // Render first, then after DOM settles scroll to top of menu
      renderMenu(MENU_ITEMS);
      requestAnimationFrame(() => {
        const searchSection = document.querySelector('.search-section');
        if (searchSection) {
          const offset = searchSection.getBoundingClientRect().top + window.pageYOffset - getStickyOffset();
          window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
        }
      });
    } else {
      // Render first so the section exists in DOM, then scroll after paint
      renderMenu(MENU_ITEMS);
      isManualScrolling = true;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const targetSection = document.getElementById(`cat-${slugify(cat)}`);
          if (targetSection) {
            const headerOffset = getStickyOffset() + 8; // +8px breathing room
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
              top: Math.max(0, offsetPosition),
              behavior: 'smooth'
            });
          }

          // Guard long enough to cover smooth-scroll duration
          setTimeout(() => {
            isManualScrolling = false;
          }, 1200);
        });
      });
    }
  }

  function updateActiveChipUI(activeBtn) {
    const allChips = chipsScrollContainer.querySelectorAll('.chip-btn');
    allChips.forEach(c => c.classList.remove('active'));

    if (activeBtn) {
      activeBtn.classList.add('active');

      // Calculate horizontal offset to center the active chip inside the scroll container
      // without triggering vertical window scroll.
      const containerWidth = chipsScrollContainer.offsetWidth;
      const chipOffsetLeft = activeBtn.offsetLeft;
      const chipWidth = activeBtn.offsetWidth;

      const scrollPosition = chipOffsetLeft - (containerWidth / 2) + (chipWidth / 2);

      chipsScrollContainer.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  }

  /**
   * Render Main Menu grouped by categories
   * Re-attaches scroll observer after every render so chips stay in sync.
   */
  function renderMenu(items) {
    menuContainer.innerHTML = '';

    if (items.length === 0) {
      noResultsState.style.display = 'flex';
      menuContainer.style.display = 'none';
      return;
    }

    noResultsState.style.display = 'none';
    menuContainer.style.display = 'flex';

    // Group items by category
    const grouped = {};
    items.forEach(item => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });

    Object.keys(grouped).forEach(cat => {
      const section = document.createElement('section');
      section.className = 'category-section animate-fade-up';
      section.id = `cat-${slugify(cat)}`;
      section.setAttribute('data-category-name', cat);

      const icon = CATEGORY_ICONS[cat] || '🍽️';

      const headerHTML = `
        <div class="category-header">
          <span class="category-header-icon">${icon}</span>
          <span>${cat}</span>
        </div>
      `;

      let dishesHTML = '<div class="dishes-list">';
      grouped[cat].forEach(dish => {
        const isVegClass = dish.isVeg ? 'veg' : 'non-veg';
        const isVegIcon = dish.isVeg ? '<div class="dot"></div>' : '<div class="triangle"></div>';

        dishesHTML += `
          <div class="dish-card" id="dish-${dish.id}">
            <div class="dish-img-wrapper">
              <img
                src="${dish.img}"
                alt="${dish.name}"
                class="dish-img"
                loading="lazy"
                decoding="async"
                width="74"
                height="74"
                onerror="this.onerror=null; this.src=FALLBACK_IMAGE;"
              >
            </div>
            <div class="dish-info">
              <h3 class="dish-name">${escapeHTML(dish.name)}</h3>
              <p class="dish-desc">${escapeHTML(dish.desc)}</p>
            </div>

            <div class="dish-meta">
              <div class="diet-badge ${isVegClass}" title="${dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}">
                ${isVegIcon}
              </div>
              <div class="dish-price">₹${dish.price}</div>
            </div>
          </div>
        `;
      });
      dishesHTML += '</div>';

      section.innerHTML = headerHTML + dishesHTML;
      menuContainer.appendChild(section);
    });

    // Re-attach the scroll observer to newly rendered sections
    attachObserverToSections();
  }

  /**
   * Instant Search Filter Handler
   */
  function setupSearchListeners() {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();

      if (query.length > 0) {
        clearSearchBtn.style.display = 'block';
      } else {
        clearSearchBtn.style.display = 'none';
      }

      const filtered = MENU_ITEMS.filter(item => {
        return item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.desc.toLowerCase().includes(query);
      });

      renderMenu(filtered);
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
      renderMenu(MENU_ITEMS);
      searchInput.focus();
    });

    resetSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearSearchBtn.style.display = 'none';
      renderMenu(MENU_ITEMS);
    });
  }

  /**
   * Build a fresh IntersectionObserver and attach it to all rendered sections.
   * Called once on init and again after every renderMenu() call.
   */
  function setupScrollObserver() {
    // rootMargin top = negative of actual sticky bar height so the chip
    // highlights only when the section title clears the sticky bar.
    scrollObserver = new IntersectionObserver((entries) => {
      if (isManualScrolling || searchInput.value.trim() !== '') return;

      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const catName = entry.target.getAttribute('data-category-name');
          if (catName) {
            activeCategory = catName;
            const matchingChip = chipsScrollContainer.querySelector(`button[data-category="${catName}"]`);
            if (matchingChip) {
              updateActiveChipUI(matchingChip);
            }
          }
        }
      });
    }, {
      root: null,
      // Top margin: push the trigger point below the sticky header + chips bar
      // Bottom margin: only fire when section is in the top ~40% of viewport
      rootMargin: `-${getStickyOffset() + 4}px 0px -55% 0px`,
      threshold: 0
    });

    attachObserverToSections();
  }

  /**
   * Attach current scrollObserver to all rendered category sections.
   */
  function attachObserverToSections() {
    if (!scrollObserver) return;
    // Disconnect first to avoid duplicate observations
    scrollObserver.disconnect();
    const categorySections = document.querySelectorAll('.category-section');
    categorySections.forEach(sec => scrollObserver.observe(sec));
  }

  /**
   * Hero Button Scroll Action — scrolls to the search bar,
   * accounting for the actual sticky header height at runtime.
   */
  function setupHeroCta() {
    if (heroCtaBtn) {
      heroCtaBtn.addEventListener('click', () => {
        const searchSection = document.querySelector('.search-section');
        if (searchSection) {
          const elementPosition = searchSection.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - getStickyOffset();

          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: 'smooth'
          });
        }
      });
    }
  }

  /**
   * Helper Utility Functions
   */
  function slugify(text) {
    return text.toString().toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-');
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g,
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  // Initialize application on DOM content loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

