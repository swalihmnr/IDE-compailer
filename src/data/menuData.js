import ramen from '../assets/ramen.png';
import spicyRamen from '../assets/spicy_ramen.png';
import shioRamen from '../assets/shio_ramen.png';
import meal from '../assets/meal.png';
import shake from '../assets/shake.png';
import biryani from '../assets/biryani.png';
import sushi from '../assets/sushi.png';

export const menuData = [
  { id: 1, category: "Ramen", name: "Umami Ramen", desc: "A bold and flavorful bowl of ramen featuring rich soy broth, tender braised pork belly, jammy eggs...", img: ramen, price: "$18.00" },
  { id: 2, category: "Ramen", name: "Spicy Volcano", desc: "An intensely rich red broth fueled by chili oil, topped with perfectly charred pork belly...", img: spicyRamen, price: "$20.00" },
  { id: 3, category: "Ramen", name: "Shio Delight", desc: "A delicate, clear sea salt broth paired with bamboo shoots and classic narutomaki...", img: shioRamen, price: "$17.00" },
  { id: 4, category: "Mains", name: "Teriyaki Meal", desc: "A classic Japanese bento-style meal with beautifully glazed teriyaki chicken, fluffy white rice...", img: meal, price: "$22.00" },
  { id: 5, category: "Mains", name: "Chicken Biryani", desc: "An incredibly aromatic and flavorful bowl of traditional spiced rice, perfectly cooked chicken...", img: biryani, price: "$24.00" },
  { id: 6, category: "Sides", name: "Sushi Platter", desc: "Assorted premium cuts of fresh salmon and tuna sashimi served with traditional maki rolls.", img: sushi, price: "$28.00" },
  { id: 7, category: "Drinks", name: "Matcha Shake", desc: "A refreshing, sweet, and creamy matcha green tea milkshake topped with rich whipped cream.", img: shake, price: "$8.00" }
];
