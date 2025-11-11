
"use client";
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

const foodItems = {
  pizza: { 
    name: 'Pizza Margherita', 
    price: 299, 
    description: 'Classic Italian pizza with tomato sauce, mozzarella, and fresh basil. Made with our signature dough and cooked in a wood-fired oven for the perfect crisp.',
    ingredients: ['Tomato sauce', 'Fresh mozzarella', 'Basil', 'Olive oil'],
    prepTime: '20-25 mins',
    calories: '850 cal',
    image: '/pizza.jpg'
  },
  burger: { 
    name: 'Classic Burger', 
    price: 199, 
    description: 'Juicy beef patty with cheddar cheese, fresh lettuce, tomato, and our special sauce, served in a brioche bun.',
    ingredients: ['Beef patty', 'Cheddar cheese', 'Lettuce', 'Tomato', 'Special sauce', 'Brioche bun'],
    prepTime: '15-20 mins',
    calories: '750 cal',
    image: '/burger.jpg'
  },
  pasta: { 
    name: 'Creamy Alfredo Pasta', 
    price: 249, 
    description: 'Fettuccine pasta in a rich and creamy Alfredo sauce with parmesan cheese and a hint of garlic.',
    ingredients: ['Fettuccine', 'Heavy cream', 'Parmesan cheese', 'Garlic', 'Butter', 'Parsley'],
    prepTime: '15-20 mins',
    calories: '920 cal',
    image: '/pasta.jpg'
  },
  salad: { 
    name: 'Caesar Salad', 
    price: 179, 
    description: 'Crisp romaine lettuce with garlic croutons, parmesan cheese, and our homemade Caesar dressing.',
    ingredients: ['Romaine lettuce', 'Parmesan cheese', 'Croutons', 'Caesar dressing', 'Black pepper'],
    prepTime: '10 mins',
    calories: '450 cal',
    image: '/salad.jpg'
  },
  sushi: { 
    name: 'Sushi Platter', 
    price: 399, 
    description: 'Assorted fresh sushi including salmon, tuna, and California rolls, served with wasabi, pickled ginger, and soy sauce.',
    ingredients: ['Sushi rice', 'Fresh salmon', 'Fresh tuna', 'Avocado', 'Cucumber', 'Nori', 'Wasabi', 'Pickled ginger'],
    prepTime: '15 mins',
    calories: '680 cal',
    image: '/sushi.jpg'
  },
  icecream: { 
    name: 'Vanilla Ice Cream', 
    price: 99, 
    description: 'Homemade vanilla bean ice cream served with your choice of toppings.',
    ingredients: ['Cream', 'Milk', 'Sugar', 'Vanilla bean', 'Egg yolks'],
    prepTime: '5 mins',
    calories: '250 cal',
    image: '/icecream.jpg'
  },
};

export default function FoodItemPage() {
  const router = useRouter();
  const params = useParams();
  const itemId = params?.itemId;
  const item = foodItems[itemId];

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <button 
            onClick={() => router.back()}
            className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
          >
            <ArrowLeft className="h-5 w-5 mr-1" /> Back to Menu
          </button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Item Not Found</h1>
            <p className="mt-2 text-gray-600">Sorry, we couldn't find the item you're looking for.</p>
            <button
              onClick={() => router.push('/menu')}
              className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              View Our Menu
            </button>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => router.back()}
          className="flex items-center text-indigo-600 hover:text-indigo-800 mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-1" /> Back to Menu
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:flex-shrink-0 md:w-1/2 bg-gray-200 flex items-center justify-center p-8">
              <div className="h-64 w-full bg-gray-300 flex items-center justify-center text-gray-500">
                Image of {item.name}
              </div>
            </div>
            <div className="p-8 md:w-1/2">
              <h1 className="text-3xl font-bold text-gray-900">{item.name}</h1>
              <p className="mt-2 text-2xl font-semibold text-indigo-600">₹{item.price}</p>
              
              <div className="mt-6">
                <h2 className="text-lg font-medium text-gray-900">Description</h2>
                <p className="mt-2 text-gray-600">{item.description}</p>
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-medium text-gray-900">Ingredients</h2>
                <ul className="mt-2 list-disc list-inside text-gray-600">
                  {item.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Preparation Time</h3>
                  <p className="text-gray-900">{item.prepTime}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Calories</h3>
                  <p className="text-gray-900">{item.calories}</p>
                </div>
              </div>

              <div className="mt-8">
                <div className="text-2xl font-bold text-gray-900">₹{item.price}</div>
                <p className="mt-2 text-sm text-gray-500">Price per serving</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
