"use client";
import { useState } from "react";
import { Button } from "./ui/button";
const Categorytab = () => {
  const categories = [
    "All",
    "Music",
    "Gaming",
    "Movies",
    "News",
    "Sports",
    "Technology",
    "Comedy",
    "Education",
    "Science",
    "Travel",
    "Food",
    "Fashion",
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  return (
    <div  className="flex tracking-wider gap-5 mb-6 overflow-x-auto pb-2">
            {categories.map((category) => (
        <Button
          key={category}
          variant={activeCategory === category ? "default" : "secondary"}
          className="whitespace-nowrap"
          onClick={() => setActiveCategory(category)}
        >
          {category}
        </Button>
      ))}

    </div>
  );
};

export default Categorytab;
