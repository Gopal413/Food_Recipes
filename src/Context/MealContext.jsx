// src/context/MealContext.jsx
import { createContext, useContext, useState } from "react";

const MealContext = createContext();

export function MealProvider({ children }) {
  const [searchText, setSearchText] = useState("");
  const [searchLetter, setSearchLetter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [areaFilter, setAreaFilter] = useState("");
  const [ingredientFilter, setIngredientFilter] = useState("");

  const value = {
    searchText,
    setSearchText,
    searchLetter,
    setSearchLetter,
    categoryFilter,
    setCategoryFilter,
    areaFilter,
    setAreaFilter,
    ingredientFilter,
    setIngredientFilter,
  };

  return <MealContext.Provider value={value}>{children}</MealContext.Provider>;
}

export function useMeals() {
  return useContext(MealContext);
}
