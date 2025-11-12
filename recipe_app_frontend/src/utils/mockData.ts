import type { Recipe } from '@/components/RecipeCard.vue'

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    image: 'https://images.unsplash.com/photo-1541745537413-b8046dc6d66c?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Basil', 'Olive oil', 'Salt'],
    tags: ['Italian', 'Vegetarian'],
    timeMinutes: 30,
    rating: 4.6,
    description: 'A timeless classic with fresh basil, mozzarella, and vibrant tomato sauce.',
    steps: [
      'Preheat oven to 475°F (245°C).',
      'Spread tomato sauce on rolled dough.',
      'Top with sliced mozzarella and basil.',
      'Drizzle with olive oil and bake 10-12 minutes.'
    ]
  },
  {
    id: '2',
    title: 'Creamy Chicken Alfredo',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Fettuccine', 'Chicken breast', 'Butter', 'Garlic', 'Cream', 'Parmesan'],
    tags: ['Pasta', 'Comfort'],
    timeMinutes: 25,
    rating: 4.7,
    description: 'Rich and creamy Alfredo tossed with tender chicken and fettuccine.',
    steps: [
      'Cook pasta until al dente.',
      'Sauté chicken and garlic in butter.',
      'Add cream, simmer, and stir in parmesan.',
      'Toss with pasta and serve.'
    ]
  },
  {
    id: '3',
    title: 'Avocado Toast with Eggs',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Sourdough', 'Avocado', 'Eggs', 'Lemon', 'Chili flakes', 'Salt', 'Pepper'],
    tags: ['Breakfast', 'Quick'],
    timeMinutes: 10,
    rating: 4.2,
    description: 'Simple, satisfying, and full of healthy fats to kickstart your day.',
    steps: [
      'Toast sourdough slices.',
      'Mash avocado with lemon, salt, and pepper.',
      'Top with fried or poached eggs and chili flakes.'
    ]
  },
  {
    id: '4',
    title: 'Beef Tacos',
    image: 'https://images.unsplash.com/photo-1601050690597-9b78a00a3a6e?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Tortillas', 'Ground beef', 'Onion', 'Tomato', 'Lettuce', 'Cheddar', 'Taco seasoning'],
    tags: ['Mexican', 'Street Food'],
    timeMinutes: 20,
    rating: 4.5,
    description: 'Juicy seasoned beef inside warm tortillas with fresh toppings.',
    steps: [
      'Brown beef with onion and seasoning.',
      'Warm tortillas.',
      'Assemble with toppings and cheese.'
    ]
  },
  {
    id: '5',
    title: 'Vegan Buddha Bowl',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Quinoa', 'Chickpeas', 'Sweet potato', 'Avocado', 'Spinach', 'Tahini', 'Lemon'],
    tags: ['Vegan', 'Healthy'],
    timeMinutes: 35,
    rating: 4.8,
    description: 'Colorful and nourishing bowl packed with plant-based goodness.',
    steps: [
      'Roast sweet potatoes.',
      'Cook quinoa.',
      'Assemble bowl with chickpeas, spinach, avocado.',
      'Drizzle with tahini lemon dressing.'
    ]
  },
  {
    id: '6',
    title: 'Spicy Ramen',
    image: 'https://images.unsplash.com/photo-1604908176997-4312f95e4e91?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Ramen noodles', 'Broth', 'Chili paste', 'Soy sauce', 'Egg', 'Scallions'],
    tags: ['Asian', 'Spicy'],
    timeMinutes: 15,
    rating: 4.3,
    description: 'A quick spicy ramen with rich broth and a soft-boiled egg.',
    steps: [
      'Boil broth with chili paste and soy.',
      'Cook noodles separately.',
      'Combine and top with egg and scallions.'
    ]
  },
  {
    id: '7',
    title: 'Greek Salad',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Tomatoes', 'Cucumber', 'Red onion', 'Olives', 'Feta', 'Olive oil', 'Oregano'],
    tags: ['Salad', 'Mediterranean'],
    timeMinutes: 10,
    rating: 4.1,
    description: 'Crisp veggies with briny feta and olives in a classic dressing.',
    steps: [
      'Chop veggies and combine.',
      'Add olives and crumbled feta.',
      'Dress with olive oil and oregano.'
    ]
  },
  {
    id: '8',
    title: 'Chocolate Chip Cookies',
    image: 'https://images.unsplash.com/photo-1541599188778-cdc73298e8f8?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Flour', 'Butter', 'Sugar', 'Brown sugar', 'Eggs', 'Chocolate chips', 'Vanilla'],
    tags: ['Dessert', 'Baking'],
    timeMinutes: 25,
    rating: 4.9,
    description: 'Chewy-centered cookies loaded with chocolate chips.',
    steps: [
      'Cream butter and sugars.',
      'Beat in eggs and vanilla. Mix dry ingredients.',
      'Fold in chips, scoop, and bake.'
    ]
  },
  {
    id: '9',
    title: 'Caprese Salad',
    image: 'https://images.unsplash.com/photo-1540040591107-08b70b6b3717?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Tomatoes', 'Mozzarella', 'Basil', 'Olive oil', 'Balsamic glaze', 'Salt', 'Pepper'],
    tags: ['Italian', 'Vegetarian'],
    timeMinutes: 8,
    rating: 4.0,
    description: 'Fresh and light salad with tomato, mozzarella, and basil.',
    steps: [
      'Slice tomatoes and mozzarella.',
      'Layer with basil, drizzle with oil and balsamic.',
      'Season to taste.'
    ]
  },
  {
    id: '10',
    title: 'Chicken Caesar Wrap',
    image: 'https://images.unsplash.com/photo-1615937691194-97dbd3f30d4b?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Tortilla', 'Chicken', 'Romaine', 'Parmesan', 'Caesar dressing'],
    tags: ['Lunch', 'Quick'],
    timeMinutes: 12,
    rating: 4.2,
    description: 'Crisp romaine and chicken wrapped with creamy Caesar dressing.',
    steps: [
      'Toss romaine with dressing and parmesan.',
      'Add sliced chicken.',
      'Wrap tightly in tortilla.'
    ]
  },
  {
    id: '11',
    title: 'Shrimp Scampi',
    image: 'https://images.unsplash.com/photo-1628294895950-9805253f7c3a?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Shrimp', 'Garlic', 'Butter', 'Lemon', 'Parsley', 'Spaghetti'],
    tags: ['Seafood', 'Pasta'],
    timeMinutes: 20,
    rating: 4.4,
    description: 'Garlicky buttery shrimp tossed with pasta and lemon.',
    steps: [
      'Cook spaghetti.',
      'Sauté garlic in butter, add shrimp.',
      'Toss with lemon juice and parsley.'
    ]
  },
  {
    id: '12',
    title: 'Stir-Fried Vegetables',
    image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Broccoli', 'Carrots', 'Bell pepper', 'Soy sauce', 'Ginger', 'Garlic'],
    tags: ['Vegan', 'Quick'],
    timeMinutes: 12,
    rating: 3.9,
    description: 'Crisp-tender veggies in a savory ginger-garlic sauce.',
    steps: [
      'Heat wok and add oil.',
      'Stir-fry vegetables.',
      'Add sauce and cook until tender-crisp.'
    ]
  },
  {
    id: '13',
    title: 'Pancakes',
    image: 'https://images.unsplash.com/photo-1587731546644-4b449a2c1b7b?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Flour', 'Milk', 'Eggs', 'Baking powder', 'Sugar', 'Butter'],
    tags: ['Breakfast', 'Sweet'],
    timeMinutes: 15,
    rating: 4.6,
    description: 'Fluffy pancakes perfect for a cozy morning.',
    steps: [
      'Mix dry and wet ingredients separately.',
      'Combine and cook on griddle.',
      'Serve with butter and syrup.'
    ]
  },
  {
    id: '14',
    title: 'Thai Green Curry',
    image: 'https://images.unsplash.com/photo-1604908554027-912b621ca0d9?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Green curry paste', 'Coconut milk', 'Chicken', 'Eggplant', 'Basil'],
    tags: ['Thai', 'Spicy'],
    timeMinutes: 30,
    rating: 4.7,
    description: 'Fragrant and spicy curry with coconut richness.',
    steps: [
      'Sauté curry paste.',
      'Add coconut milk and simmer.',
      'Add chicken and vegetables, cook through.',
      'Finish with basil.'
    ]
  },
  {
    id: '15',
    title: 'Quinoa Salad with Feta',
    image: 'https://images.unsplash.com/photo-1569058242567-93de6f0f7a32?q=80&w=1200&auto=format&fit=crop',
    ingredients: ['Quinoa', 'Cucumber', 'Tomato', 'Feta', 'Parsley', 'Lemon', 'Olive oil'],
    tags: ['Healthy', 'Vegetarian'],
    timeMinutes: 25,
    rating: 4.1,
    description: 'Refreshing quinoa salad with tangy feta and herbs.',
    steps: [
      'Cook quinoa and cool.',
      'Chop veggies and combine.',
      'Dress with lemon and olive oil, add feta.'
    ]
  }
]
