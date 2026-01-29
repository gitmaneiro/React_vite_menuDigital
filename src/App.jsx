import React from 'react';
import Header2 from './components/Header2';
import Banner from './components/Banner';
import MenuSection from './components/MenuSection';
import Footer from "./components/Footer";
import './App.css';

const App = () => {
  const breakfastItems = [
    { name: "Eggs Benedict", price: "4.99", image: "/breakfast1.jpg", description: "Huevos pochados sobre pan tostado con jamón y salsa holandesas." },
    { name: "Waffle Fresh Berries", price: "3.99", image: "/breakfast2.jpg", description: "Huevos pochados sobre pan tostado con jamón y salsa holandesas." },
    { name: "Poridge With Cherries", price: "6.99", image: "/breakfast3.jpg", description: "Huevos pochados sobre pan tostado con jamón y salsa holandesas." },
    { name: "Poached Egg Sandwiches", price: "5.99", image: "/breakfast4.jpg", description: "Huevos pochados sobre pan tostado con jamón y salsa holandesas." },
    { name: "Banana and Blackberry Toast", price: "4.99", image: "/breakfast5.jpg", description: "Huevos pochados sobre pan tostado con jamón y salsa holandesas." },
  ];

  const mainItems = [
    { name: "Lasagna", price: "4.99", image: "/main1.jpg" },
    { name: "Beef Stew", price: "3.99", image: "/main2.jpg" },
    { name: "Salmon Steak", price: "6.99", image: "/main3.jpg" },
    { name: "Spaghetti", price: "5.99", image: "/main4.jpg" },
    { name: "Green Pea Soup", price: "4.99", image: "/main5.jpg" },
  ];

  const saladItems = [
    { name: "Poke Salad", price: "4.99", image: "/salad1.jpg" },
    { name: "Salmon Salad", price: "3.99", image: "/salad2.jpg" },
    { name: "Diet Salad", price: "6.99", image: "/salad3.jpg" },
    { name: "Avocado Tuna Salad", price: "5.99", image: "/salad4.jpg" },
    { name: "Organic Ham Salad", price: "4.99", image: "/salad5.jpg" },
  ];

  return (
    <div className="app">
      <Header2 />
      <Banner />
      <MenuSection title="Desayunos" items={breakfastItems} id="breakfast" />
      <MenuSection title="Platos Principales" items={mainItems} id="main" />
      <MenuSection title="Ensaladas" items={saladItems} id="salads" />
      <Footer />
    </div>
  );
};

export default App;


