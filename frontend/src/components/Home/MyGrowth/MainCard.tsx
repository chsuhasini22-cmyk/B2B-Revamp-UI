import React from "react";
import QuickReadsCard from "./QuickReadsCard";
import WatchListenCard from "./WatchListenCard";

// Sample data - replace with your actual data source
const sampleQuickReads = [
  {
    id: "1",
    title: "Power of Berries in Everyday Nutrition",
    description:
      "Discover how blueberries, strawberries, and raspberries boost immunity, brain health, and digestion and how to use them in your daily diet.",
    author: "Kathryn Miles",
    pages: 2,
    imageUrl: "/read1.png", // Replace with actual image path
  },
  {
    id: "2",
    title:
      "Leveraging the Advantages of Fruits for Weight Loss and Mental Health",
    description:
      "Learn the benefits of incorporating nutritious foods like leafy greens, lean proteins, and whole grains into your diet for effective weight loss.",
    author: "Kathryn Miles",
    pages: 2,
    imageUrl: "/read2.png", // Replace with actual image path
  },
  {
    id: "3",
    title: "Peanut Sauce & Salad Rolls",
    description:
      "Explore the amazing health benefits of Vietnamese spring rolls, packed with fresh vegetables, herbs, and lean proteins. These delicious rolls can enhance your immune...",
    author: "Kathryn Miles",
    pages: 2,
    imageUrl: "/read3.png", // Replace with actual image path
  },
  {
    id: "4",
    title: "Sprout-Powered Sandwiches: A Healthy Twist",
    description:
      "Discover how blueberries, strawberries, and raspberries boost immunity, brain health, and digestion — and how to use them in your daily diet.",
    author: "Kathryn Miles",
    pages: 2,
    imageUrl: "/read4.png", // Replace with actual image path
  },
];

const sampleWatchListen = [
  {
    id: "1",
    title:
      "Exploring the Wonders of Quinoa: A Comprehensive Guide for Health Seekers",
    author: "Annette Black",
    views: "25 lakh views",
    duration: "12 mins",
    imageUrl: "/WatchListen1.png", // Replace with actual image path
  },
  {
    id: "2",
    title: "Nutri-Boost: How Leafy Greens Can Transform Your Everyday Meals",
    author: "Guy Hawkins",
    views: "25 lakh views",
    duration: "12 mins",
    imageUrl: "/WatchListen2.png", // Replace with actual image path
  },
  {
    id: "3",
    title: "The Superfood Revolution: Why Nuts Should Be Your Favorite Snack",
    author: "Savannah Nguyen",
    views: "25 lakh views",
    duration: "12 mins",
    imageUrl: "/WatchListen3.png", // Replace with actual image path
  },
  {
    id: "4",
    title: "Nutritious Delights: Enhance Your Wellbeing with These Tiny Seeds",
    author: "Ronald Richards",
    views: "25 lakh views",
    duration: "12 mins",
    imageUrl: "/WatchListen4.png", // Replace with actual image path
  },
];

export default function MyGrowthMainCard() {
  return (
    <div className="p-6 space-y-8">
      <QuickReadsCard items={sampleQuickReads} />
      <WatchListenCard items={sampleWatchListen} />
    </div>
  );
}
