// src/App.jsx
import { Routes, Route } from "react-router-dom";
import { MealProvider } from "./Context/MealContext"
import Home from "./Pages/Home";
import SearchPage from "./Pages/SearchPage";
import CategoriesPage from "./Pages/CategoriesPage";
import FilterPage from "./Pages/FilterPage";
import MealDetailPage from "./Pages/MealDetailPage";


function App() {
  return (
    
    <MealProvider>
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/filter" element={<FilterPage />} />
        <Route path="/meals/:id" element={<MealDetailPage />} />
      </Routes>
   
    </MealProvider>
  );
}

export default App;
