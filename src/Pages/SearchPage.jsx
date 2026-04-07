// src/pages/SearchPage.jsx
import { useState, useEffect } from "react";
import Layout from "../Layout/Layout";
import { useMeals } from "../Context/MealContext";
import SearchForm from "../Components/SearchForm";
import MealCard from "../Components/MealCard";
import useFetch from "../hooks/UseFetch";

function buildSearchUrl(searchText, searchLetter) {
  if (searchText.trim()) {
    return `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
      searchText.trim()
    )}`;
  }
  if (searchLetter.trim()) {
    return `https://www.themealdb.com/api/json/v1/1/search.php?f=${encodeURIComponent(
      searchLetter.trim()
    )}`;
  }
  return "";
}

function SearchPage() {
  const { searchText, searchLetter } = useMeals();
  const [url, setUrl] = useState("");

  const { data, loading, error } = useFetch(url);
  const meals = data?.meals || [];

  useEffect(() => {
    // optional: auto search by default letter
    setUrl(buildSearchUrl(searchText, searchLetter || "a"));
  }, []);

  const handleSearch = () => {
    const newUrl = buildSearchUrl(searchText, searchLetter);
    setUrl(newUrl);
  };

  return (
    <Layout>
      <section className="w-full bg-[url('./Images/Food.png')]
        bg-cover bg-center bg-no-repeat" >
        <h1 className="text-2xl font-bold text-slate-400 mb-4">
          Search Meals
        </h1>

        <SearchForm onSubmit={handleSearch} />

        {loading && url && <p>Loading meals...</p>}
        {error && <p className="text-red-600">Error: {error.message}</p>}
        {!loading && url && !meals.length && (
          <p className="text-slate-500">No meals found.</p>
        )}

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default SearchPage;
