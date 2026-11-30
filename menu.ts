export type MenuCategory =
  | 'Soups'
  | 'Starters'
  | 'Kebabs'
  | 'Momos'
  | 'Biryani & Rice'
  | 'Curries'
  | 'Indian Breads'
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Fast Food'
  | 'Drinks'
  | 'Desserts';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Soups',
  'Starters',
  'Kebabs',
  'Momos',
  'Biryani & Rice',
  'Curries',
  'Indian Breads',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Fast Food',
  'Drinks',
  'Desserts',
];

export type IllustrationKind =
  | 'soup'
  | 'starter'
  | 'kebab'
  | 'momo'
  | 'biryani'
  | 'rice'
  | 'curry'
  | 'bread'
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'fastfood'
  | 'drinks-elixir'
  | 'drinks-coffee'
  | 'drinks-cooler'
  | 'dessert';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  dietary: 'Veg' | 'Non-Veg';
  highlight?: string;
  image?: string;
  illustration: IllustrationKind;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface OrderFormData {
  customerName: string;
  tableNumber: string;
  mobileNumber: string;
  specialInstructions: string;
}

export const OWNER_PHONE_DISPLAY = '9395369145';
export const OWNER_WHATSAPP_E164 = '919395369145';

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_aurum_table_1795980684189.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // ==================== SOUPS (5-Star Classics) ====================
  {
    id: 'sp-mulligatawny',
    name: 'Royal Mulligatawny Soup',
    category: 'Soups',
    price: 260,
    description:
      'Five-star hotel classic lentil, roasted green apple, and curry-leaf velouté finished with saffron cream and toasted almonds.',
    dietary: 'Veg',
    highlight: '5-Star Classic',
    illustration: 'soup',
  },
  {
    id: 'sp-sweet-corn-chicken',
    name: 'Classic Sweet Corn Chicken Soup',
    category: 'Soups',
    price: 290,
    description:
      'Silky slow-simmered broth with tender shredded chicken, sweet American corn kernels, and freshly cracked white pepper.',
    dietary: 'Non-Veg',
    illustration: 'soup',
  },
  {
    id: 'sp-veg-manchow',
    name: 'Crispy Noodle Veg Manchow Soup',
    category: 'Soups',
    price: 250,
    description:
      'Aromatic roasted garlic, ginger, soy, and wild mushroom broth topped with crunchy golden fried noodles.',
    dietary: 'Veg',
    illustration: 'soup',
  },
  {
    id: 'sp-tomato-basil',
    name: 'Roasted Tomato & Basil Velouté',
    category: 'Soups',
    price: 260,
    description:
      'Vine-ripened Roma tomatoes slow-roasted with sweet basil, aged cream, and artisanal herb sourdough croutons.',
    dietary: 'Veg',
    illustration: 'soup',
  },
  {
    id: 'sp-hot-sour-chicken',
    name: 'Szechuan Hot & Sour Chicken Soup',
    category: 'Soups',
    price: 300,
    description:
      'Bold peppery bamboo-shoot, wood-ear mushroom, and shredded chicken consommé balanced with aged black vinegar.',
    dietary: 'Non-Veg',
    illustration: 'soup',
  },

  // ==================== STARTERS (Veg & Non-Veg) ====================
  {
    id: 'st-lotus-stem',
    name: 'Crispy Honey Chili Lotus Stem',
    category: 'Starters',
    price: 390,
    description:
      'Signature five-star appetizer of crisp-fried lotus root tossed in wildflower honey, smoked red chili, and toasted sesame.',
    dietary: 'Veg',
    highlight: '5-Star Classic',
    illustration: 'starter',
  },
  {
    id: 'st-malai-broccoli',
    name: 'Tandoori Malai Broccoli & Pine Nuts',
    category: 'Starters',
    price: 410,
    description:
      'Charred tender florets marinated in cream cheese, green cardamom, and nutmeg, finished with toasted pine nuts.',
    dietary: 'Veg',
    illustration: 'starter',
  },
  {
    id: 'st-dahi-sholey',
    name: 'Dahi Ke Sholey (Crisp Yogurt Rolls)',
    category: 'Starters',
    price: 370,
    description:
      'Golden crisp pockets filled with spiced hung curd, pomegranate, ginger, and bell peppers, served with mint relish.',
    dietary: 'Veg',
    illustration: 'starter',
  },
  {
    id: 'st-amritsari-fish',
    name: 'Amritsari Ajwaini Fish Fingers',
    category: 'Starters',
    price: 520,
    description:
      'Crisp chickpea-crusted river sole fillets spiced with carom seeds and chaat masala, paired with tartar and mint dip.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    illustration: 'starter',
  },
  {
    id: 'st-garlic-prawns',
    name: 'Chili Garlic Butter Tiger Prawns',
    category: 'Starters',
    price: 640,
    description:
      'Succulent tiger prawns wok-seared in burnt garlic butter, crushed red chili, cracked black pepper, and curry leaves.',
    dietary: 'Non-Veg',
    highlight: '5-Star Classic',
    illustration: 'starter',
  },
  {
    id: 'st-chicken-65',
    name: 'Chicken 65 Curry-Leaf Crunch',
    category: 'Starters',
    price: 440,
    description:
      'Crisp Southern-spiced boneless chicken bites tossed with tempered mustard seeds, green chili, and crispy curry leaves.',
    dietary: 'Non-Veg',
    illustration: 'starter',
  },

  // ==================== KEBABS (Veg & Non-Veg) ====================
  {
    id: 'kb-galouti',
    name: 'Lucknowi Mutton Galouti Kebab',
    category: 'Kebabs',
    price: 620,
    description:
      'Melt-in-the-mouth minced lamb medallions infused with 32 royal Awadhi spices, served over saffron ulte-tawe paratha.',
    dietary: 'Non-Veg',
    highlight: '5-Star Classic',
    illustration: 'kebab',
  },
  {
    id: 'kb-murgh-malai',
    name: 'Murgh Malai Tikka',
    category: 'Kebabs',
    price: 510,
    description:
      'Charcoal-roasted chicken thigh morsels marinated in cashew cream, aged cheddar, white pepper, and green cardamom.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    illustration: 'kebab',
  },
  {
    id: 'kb-mutton-seekh',
    name: 'Gilafi Mutton Seekh Kebab',
    category: 'Kebabs',
    price: 560,
    description:
      'Hand-minced lamb skewers crusted with fine bell peppers, fresh coriander, and ginger over glowing charcoal embers.',
    dietary: 'Non-Veg',
    illustration: 'kebab',
  },
  {
    id: 'kb-tandoori-prawns',
    name: 'Tandoori Jhinga (Jumbo Prawns)',
    category: 'Kebabs',
    price: 740,
    description:
      'Jumbo king prawns glazed with carom seed, yellow chili, and saffron butter, blistered in the clay tandoor.',
    dietary: 'Non-Veg',
    highlight: '5-Star Classic',
    illustration: 'kebab',
  },
  {
    id: 'kb-paneer-tikka',
    name: 'Bhatti Ka Paneer Tikka',
    category: 'Kebabs',
    price: 440,
    description:
      'Artisanal cottage cheese cubes marinated in smoked Kashmiri chili, roasted cumin, and cold-pressed mustard oil.',
    dietary: 'Veg',
    illustration: 'kebab',
  },
  {
    id: 'kb-hara-bhara',
    name: 'Subz Hara Bhara Kebab',
    category: 'Kebabs',
    price: 380,
    description:
      'Pan-seared spinach, green pea, and roasted cashew patties stuffed with spiced cottage cheese and mint.',
    dietary: 'Veg',
    illustration: 'kebab',
  },

  // ==================== MOMOS (Veg & Non-Veg) ====================
  {
    id: 'mm-veg-steamed',
    name: 'Classic Himalayan Veg Steamed Momos',
    category: 'Momos',
    price: 240,
    description:
      'Hand-pleated delicate dumplings filled with finely diced cabbage, bok choy, ginger, and sesame oil, with fiery red chutney.',
    dietary: 'Veg',
    illustration: 'momo',
  },
  {
    id: 'mm-chicken-steamed',
    name: 'Juicy Chicken Steamed Momos',
    category: 'Momos',
    price: 280,
    description:
      'Tender minced chicken, spring onion, and ginger-broth dumplings steamed in bamboo baskets with roasted chili-garlic dip.',
    dietary: 'Non-Veg',
    highlight: 'Popular',
    illustration: 'momo',
  },
  {
    id: 'mm-veg-kothey',
    name: 'Pan-Seared Kothey Veg Momos',
    category: 'Momos',
    price: 270,
    description:
      'Golden crisp-bottomed pan-seared vegetable momos finished with toasted sesame and Himalayan chili oil.',
    dietary: 'Veg',
    illustration: 'momo',
  },
  {
    id: 'mm-chicken-tandoori',
    name: 'Tandoori Chicken Tikka Momos',
    category: 'Momos',
    price: 340,
    description:
      'Clay-oven charred chicken dumplings glazed in smoky tikka masala, cream, butter, and freshly ground chaat spice.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    illustration: 'momo',
  },
  {
    id: 'mm-veg-kurkure',
    name: 'Kurkure Crispy Veg Momos',
    category: 'Momos',
    price: 290,
    description:
      'Crunchy panko-crusted golden vegetable dumplings served with creamy Szechuan dip and roasted tomato chutney.',
    dietary: 'Veg',
    illustration: 'momo',
  },
  {
    id: 'mm-chicken-kurkure',
    name: 'Kurkure Crispy Chicken Momos',
    category: 'Momos',
    price: 330,
    description:
      'Golden crunchy spiced chicken momos served hot with smoky chipotle mayo and fiery Himalayan chili sauce.',
    dietary: 'Non-Veg',
    illustration: 'momo',
  },
  {
    id: 'mm-veg-schezwan',
    name: 'Wok-Tossed Schezwan Veg Momos',
    category: 'Momos',
    price: 290,
    description:
      'Steamed vegetable momos tossed in fiery house Schezwan peppercorn glaze, bell peppers, and spring onions.',
    dietary: 'Veg',
    illustration: 'momo',
  },
  {
    id: 'mm-chicken-schezwan',
    name: 'Wok-Tossed Schezwan Chicken Momos',
    category: 'Momos',
    price: 330,
    description:
      'Juicy chicken dumplings wok-tossed in house Szechuan chili-garlic sauce with scallions and toasted sesame.',
    dietary: 'Non-Veg',
    illustration: 'momo',
  },

  // ==================== BIRYANI & RICE (All-India Biryanis & Rice) ====================
  {
    id: 'br-hyderabadi-chicken',
    name: 'Royal Hyderabadi Chicken Dum Biryani',
    category: 'Biryani & Rice',
    price: 490,
    description:
      'Long-grain aged basmati slow-cooked on dum with saffron, spiced marinated chicken, caramelized onions, mint, and raita.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    image: '/src/assets/images/dish_lunch_biryani_1795980685018.jpg',
    illustration: 'biryani',
  },
  {
    id: 'br-lucknowi-mutton',
    name: 'Lucknowi Awadhi Mutton Dum Biryani',
    category: 'Biryani & Rice',
    price: 620,
    description:
      'Delicate saffron-infused yakhni basmati layered with slow-braised mutton, rose water, kewra, and toasted cashews.',
    dietary: 'Non-Veg',
    highlight: '5-Star Classic',
    illustration: 'biryani',
  },
  {
    id: 'br-kolkata-chicken',
    name: 'Kolkata Chicken & Aloo Dum Biryani',
    category: 'Biryani & Rice',
    price: 480,
    description:
      'Fragrant subtly spiced Bengal-style basmati with tender chicken, golden slow-cooked potato, and boiled farm egg.',
    dietary: 'Non-Veg',
    illustration: 'biryani',
  },
  {
    id: 'br-malabar-prawn',
    name: 'Malabar Thalassery Prawn Biryani',
    category: 'Biryani & Rice',
    price: 650,
    description:
      'Aromatic Kerala jeerakasala rice layered with caramelized shallots, curry leaves, ghee, and masala-seared prawns.',
    dietary: 'Non-Veg',
    illustration: 'biryani',
  },
  {
    id: 'br-subz-dum',
    name: 'Subz Handi Zafrani Biryani',
    category: 'Biryani & Rice',
    price: 420,
    description:
      'Clay-pot dum biryani of seasonal vegetables, paneer cubes, Kashmiri saffron milk, mint, and crisp birista.',
    dietary: 'Veg',
    illustration: 'biryani',
  },
  {
    id: 'br-kashmiri-pulao',
    name: 'Kashmiri Saffron & Dry-Fruit Pulao',
    category: 'Biryani & Rice',
    price: 360,
    description:
      'Fragrant basmati tossed in pure cow ghee with roasted cashews, golden raisins, almonds, pomegranate, and saffron.',
    dietary: 'Veg',
    highlight: '5-Star Classic',
    illustration: 'rice',
  },
  {
    id: 'br-jeera-rice',
    name: 'Roasted Cumin Jeera Basmati Rice',
    category: 'Biryani & Rice',
    price: 240,
    description:
      'Fluffy aged Himalayan basmati tempered with crackling whole cumin seeds, clarified butter, and fresh coriander.',
    dietary: 'Veg',
    illustration: 'rice',
  },
  {
    id: 'br-ghee-rice',
    name: 'Malabar Ghee Roast Curry-Leaf Rice',
    category: 'Biryani & Rice',
    price: 270,
    description:
      'Aromatic rice tempered with pure ghee, crispy curry leaves, whole spices, and golden fried shallots.',
    dietary: 'Veg',
    illustration: 'rice',
  },
  {
    id: 'br-steamed-rice',
    name: 'Steamed Aged Basmati Rice',
    category: 'Biryani & Rice',
    price: 200,
    description:
      'Light, long-grain aged basmati rice steamed to perfection to pair with rich curries and dals.',
    dietary: 'Veg',
    illustration: 'rice',
  },

  // ==================== CURRIES (5-Star Veg & Non-Veg) ====================
  {
    id: 'cr-butter-chicken',
    name: 'Old Delhi Butter Chicken (Murgh Makhani)',
    category: 'Curries',
    price: 560,
    description:
      'Clay-oven roasted chicken tikka simmered in velvety heirloom tomato, kasuri methi, and cultured butter sauce.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    illustration: 'curry',
  },
  {
    id: 'cr-rogan-josh',
    name: 'Kashmiri Lamb Rogan Josh',
    category: 'Curries',
    price: 640,
    description:
      'Braised tender lamb simmered in Kashmiri red chili, roasted fennel, ginger powder, and saffron jus.',
    dietary: 'Non-Veg',
    highlight: '5-Star Classic',
    illustration: 'curry',
  },
  {
    id: 'cr-mutton-nihari',
    name: 'Awadhi Slow-Simmered Mutton Nihari',
    category: 'Curries',
    price: 680,
    description:
      'Overnight slow-cooked lamb shanks in rich spiced bone-marrow, nutmeg, and long-pepper royal gravy.',
    dietary: 'Non-Veg',
    highlight: '5-Star Classic',
    illustration: 'curry',
  },
  {
    id: 'cr-goan-prawn',
    name: 'Goan Coconut & Kokum Prawn Curry',
    category: 'Curries',
    price: 660,
    description:
      'Fresh coastal tiger prawns gently poached in roasted coriander, tangy kokum, and silky coconut milk.',
    dietary: 'Non-Veg',
    illustration: 'curry',
  },
  {
    id: 'cr-dal-makhani',
    name: '24-Hour Smoked Dal Makhani',
    category: 'Curries',
    price: 420,
    description:
      'Whole black urad lentils slow-simmered overnight over charcoal embers with fresh cream and cultured white butter.',
    dietary: 'Veg',
    highlight: 'Signature',
    illustration: 'curry',
  },
  {
    id: 'cr-shahi-paneer',
    name: 'Shahi Kesar Paneer Korma',
    category: 'Curries',
    price: 460,
    description:
      'Soft malai paneer simmered in velvety cashew, Kashmiri saffron, and green cardamom royal gravy.',
    dietary: 'Veg',
    illustration: 'curry',
  },
  {
    id: 'cr-kadai-paneer',
    name: 'Kadai Paneer & Charred Peppers',
    category: 'Curries',
    price: 440,
    description:
      'Cottage cheese tossed in freshly pounded coriander seeds, smoked red chili, tomato masala, and crisp peppers.',
    dietary: 'Veg',
    illustration: 'curry',
  },
  {
    id: 'cr-malai-kofta',
    name: 'Stuffed Malai Kofta in Gold Gravy',
    category: 'Curries',
    price: 450,
    description:
      'Melt-in-the-mouth paneer and khoya dumplings stuffed with pistachios and raisins in rich saffron-cashew sauce.',
    dietary: 'Veg',
    illustration: 'curry',
  },

  // ==================== INDIAN BREADS ====================
  {
    id: 'ib-garlic-naan',
    name: 'Burnt Garlic & Coriander Butter Naan',
    category: 'Indian Breads',
    price: 120,
    description:
      'Blistered tandoori flatbread brushed with roasted garlic butter and scattered with fresh cilantro.',
    dietary: 'Veg',
    highlight: 'Popular',
    illustration: 'bread',
  },
  {
    id: 'ib-butter-naan',
    name: 'Classic Tandoori Butter Naan',
    category: 'Indian Breads',
    price: 95,
    description:
      'Soft, pillowy clay-oven leavened flatbread glazed generously with melted cultured butter.',
    dietary: 'Veg',
    illustration: 'bread',
  },
  {
    id: 'ib-truffle-cheese-naan',
    name: 'Truffle Cheese & Chili Naan',
    category: 'Indian Breads',
    price: 180,
    description:
      'Five-star signature naan stuffed with molten cheddar, mozzarella, mild green chili, and white truffle butter.',
    dietary: 'Veg',
    highlight: '5-Star Classic',
    illustration: 'bread',
  },
  {
    id: 'ib-lachha-paratha',
    name: 'Flaky Ghee Lachha Paratha',
    category: 'Indian Breads',
    price: 110,
    description:
      'Multi-layered crisp whole-wheat spiral flatbread brushed with clarified cow ghee.',
    dietary: 'Veg',
    illustration: 'bread',
  },
  {
    id: 'ib-amritsari-kulcha',
    name: 'Amritsari Stuffed Aloo Kulcha',
    category: 'Indian Breads',
    price: 150,
    description:
      'Crisp clay-oven kulcha stuffed with spiced mashed potato, dried pomegranate seeds, and fresh coriander.',
    dietary: 'Veg',
    illustration: 'bread',
  },
  {
    id: 'ib-tandoori-roti',
    name: 'Tandoori Whole-Wheat Roti',
    category: 'Indian Breads',
    price: 70,
    description:
      'Crisp traditional whole-wheat flatbread baked fresh on the inner wall of the charcoal tandoor.',
    dietary: 'Veg',
    illustration: 'bread',
  },
  {
    id: 'ib-rumali-roti',
    name: 'Hand-Tossed Rumali Roti',
    category: 'Indian Breads',
    price: 90,
    description:
      'Paper-thin, handkerchief-soft griddle flatbread tossed by hand and folded warm for kebabs and curries.',
    dietary: 'Veg',
    illustration: 'bread',
  },

  // ==================== BREAKFAST ====================
  {
    id: 'bf-avocado-benedict',
    name: 'Truffle Avocado Eggs Benedict',
    category: 'Breakfast',
    price: 420,
    description:
      'Toasted artisan sourdough layered with smashed avocado, poached farm eggs, saffron-spiced hollandaise, and vine tomatoes.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    image: '/src/assets/images/dish_breakfast_royal_1795980683745.jpg',
    illustration: 'breakfast',
  },
  {
    id: 'bf-kesar-omelette',
    name: 'Kesar Masala Omelette & Brioche',
    category: 'Breakfast',
    price: 280,
    description:
      'Fluffy three-egg folded omelette infused with green chili, coriander, aged cheddar, and warm buttered brioche toast.',
    dietary: 'Non-Veg',
    illustration: 'breakfast',
  },
  {
    id: 'bf-cardamom-toast',
    name: 'Cardamom Honey French Toast',
    category: 'Breakfast',
    price: 340,
    description:
      'Thick-cut caramelized brioche soaked in cardamom vanilla custard, topped with toasted pistachios and wildflower honey.',
    dietary: 'Veg',
    illustration: 'breakfast',
  },

  // ==================== LUNCH ====================
  {
    id: 'ln-royal-nonveg-thali',
    name: 'Grand Aurum Non-Veg Executive Thali',
    category: 'Lunch',
    price: 790,
    description:
      'Five-star curated platter with Butter Chicken, Lamb Rogan Josh, Dal Makhani, Chicken Tikka, Jeera Rice, Garlic Naan, Raita & Dessert.',
    dietary: 'Non-Veg',
    highlight: '5-Star Classic',
    illustration: 'lunch',
  },
  {
    id: 'ln-royal-veg-thali',
    name: 'Grand Aurum Vegetarian Royal Thali',
    category: 'Lunch',
    price: 680,
    description:
      'Complete royal meal featuring Shahi Paneer, Dal Makhani, Paneer Tikka, Subz Biryani, Butter Naan, Lachha Paratha & Sweet.',
    dietary: 'Veg',
    highlight: '5-Star Classic',
    illustration: 'lunch',
  },
  {
    id: 'ln-herb-chicken-bowl',
    name: 'Chargrilled Herb Chicken Quinoa Bowl',
    category: 'Lunch',
    price: 460,
    description:
      'Rosemary-marinated grilled chicken breast over warm spiced quinoa, charred corn, roasted peppers, and garlic tahini.',
    dietary: 'Non-Veg',
    illustration: 'lunch',
  },

  // ==================== DINNER ====================
  {
    id: 'dn-tandoori-platter',
    name: 'Charcoal Tandoori & Makhani Feast',
    category: 'Dinner',
    price: 680,
    description:
      'Clay-oven charred paneer and chicken tikka served alongside velvety tomato makhani gravy and blistered garlic butter naan.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    image: '/src/assets/images/dish_dinner_tandoori_1795980684831.jpg',
    illustration: 'dinner',
  },
  {
    id: 'dn-black-garlic-paneer',
    name: 'Black Garlic Butter Paneer Steak',
    category: 'Dinner',
    price: 540,
    description:
      'Pan-seared malai paneer medallions glazed in black garlic peppercorn jus with truffle mashed potatoes and greens.',
    dietary: 'Veg',
    illustration: 'dinner',
  },

  // ==================== FAST FOOD ====================
  {
    id: 'ff-truffle-burger',
    name: 'Double Truffle Smash Burger & Fries',
    category: 'Fast Food',
    price: 450,
    description:
      'Two seared prime patties with melted aged cheddar, caramelized onions, house truffle aioli on brioche, plus parmesan fries.',
    dietary: 'Non-Veg',
    highlight: 'Signature',
    image: '/src/assets/images/dish_fastfood_burger_1795980684760.jpg',
    illustration: 'fastfood',
  },
  {
    id: 'ff-peri-sliders',
    name: 'Crispy Peri-Peri Paneer Sliders',
    category: 'Fast Food',
    price: 360,
    description:
      'Three golden panko-crusted paneer sliders tossed in smoked peri-peri glaze with pickled jalapenos and chipotle slaw.',
    dietary: 'Veg',
    illustration: 'fastfood',
  },
  {
    id: 'ff-woodfired-margherita',
    name: 'Artisan Burrata Margherita Pizza',
    category: 'Fast Food',
    price: 410,
    description:
      'Blistered sourdough crust topped with San Marzano tomato sauce, creamy burrata, sweet basil, and cold-pressed olive oil.',
    dietary: 'Veg',
    illustration: 'fastfood',
  },

  // ==================== DRINKS ====================
  {
    id: 'dr-saffron-elixir',
    name: 'Smoked Saffron & Blood Orange Elixir',
    category: 'Drinks',
    price: 220,
    description:
      'Zero-proof botanical spritz crafted with Kashmiri saffron infusion, charred blood orange, ginger fizz, and rosemary smoke.',
    dietary: 'Veg',
    highlight: 'House Craft',
    illustration: 'drinks-elixir',
  },
  {
    id: 'dr-vanilla-coldbrew',
    name: 'Madagascar Vanilla Gold Cold Brew',
    category: 'Drinks',
    price: 190,
    description:
      '18-hour Chikmagalur single-estate cold brew layered with velvety Madagascar vanilla cream and toasted cacao dust.',
    dietary: 'Veg',
    illustration: 'drinks-coffee',
  },
  {
    id: 'dr-mango-mint-cooler',
    name: 'Alphonso Mango & Mint Cooler',
    category: 'Drinks',
    price: 180,
    description:
      'Chilled Ratnagiri Alphonso puree muddled with garden mint, lime zest, sparkling soda, and black salt rim.',
    dietary: 'Veg',
    illustration: 'drinks-cooler',
  },

  // ==================== DESSERTS ====================
  {
    id: 'ds-gold-lava-cake',
    name: '24K Gold Dark Chocolate Lava Cake',
    category: 'Desserts',
    price: 360,
    description:
      'Warm 70% Belgian dark chocolate fondant finished with edible gold leaf, crushed Iranian pistachios, and vanilla bean gelato.',
    dietary: 'Veg',
    highlight: 'Signature',
    image: '/src/assets/images/dish_dessert_lava_1795980686718.jpg',
    illustration: 'dessert',
  },
  {
    id: 'ds-gulab-jamun-rabri',
    name: 'Warm Gulab Jamun & Saffron Rabri',
    category: 'Desserts',
    price: 290,
    description:
      'Caramelized khoya dumplings served warm over chilled saffron-cardamom thickened rabri and slivered pistachios.',
    dietary: 'Veg',
    highlight: '5-Star Classic',
    illustration: 'dessert',
  },
  {
    id: 'ds-rasmalai-leches',
    name: 'Saffron Pistachio Tres Leches',
    category: 'Desserts',
    price: 310,
    description:
      'Feather-light sponge steeped in saffron cardamom reduced milk, crowned with whipped mascarpone and rose petals.',
    dietary: 'Veg',
    illustration: 'dessert',
  },
  {
    id: 'ds-espresso-tiramisu',
    name: 'Classic Espresso Mascarpone Tiramisu',
    category: 'Desserts',
    price: 330,
    description:
      'Espresso-soaked savoiardi layered with whipped mascarpone zabaglione and bitter Dutch cocoa dusting.',
    dietary: 'Veg',
    illustration: 'dessert',
  },
];

export function buildOrderMessage(
  form: OrderFormData,
  cartItems: CartItem[],
  totalAmount: number
): string {
  const itemLines = cartItems
    .map(({ item, quantity }) => `${item.name} × ${quantity}`)
    .join('\n');

  const instructions = form.specialInstructions.trim() || 'None';

  return [
    'New Restaurant Order!',
    `Customer Name: ${form.customerName.trim()}`,
    `Table Number: ${form.tableNumber.trim()}`,
    `Mobile Number: ${form.mobileNumber.trim()}`,
    'Order Details:',
    itemLines,
    `Total Amount: ₹${totalAmount}`,
    `Special Instructions: ${instructions}`,
  ].join('\n');
}

export function buildSmsHref(message: string): string {
  return `sms:${OWNER_PHONE_DISPLAY}?body=${encodeURIComponent(message)}`;
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${OWNER_WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}
