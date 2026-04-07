// src/pages/FilterPage.jsx
import { useState } from "react";
import Layout from "../Layout/Layout";
import useFetch from "../hooks/UseFetch";
import MealCard from "../Components/MealCard";

const LIST_C_URL =
  "https://www.themealdb.com/api/json/v1/1/list.php?c=list";
const LIST_A_URL =
  "https://www.themealdb.com/api/json/v1/1/list.php?a=list";
const LIST_I_URL =
  "https://www.themealdb.com/api/json/v1/1/list.php?i=list";

function FilterPage() {
  const [mode, setMode] = useState("c"); // c, a, i
  const [value, setValue] = useState("");

  const { data: listC } = useFetch(LIST_C_URL);
  const { data: listA } = useFetch(LIST_A_URL);
  const { data: listI } = useFetch(LIST_I_URL);

  const url =
    mode === "c" && value
      ? `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(
          value
        )}`
      : mode === "a" && value
      ? `https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(
          value
        )}`
      : mode === "i" && value
      ? `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
          value
        )}`
      : "";

  const {
    data: filteredData,
    loading,
    error,
  } = useFetch(url);

  const meals = filteredData?.meals || [];

  const options =
    mode === "c"
      ? listC?.meals || []
      : mode === "a"
      ? listA?.meals || []
      : listI?.meals || [];

  return (
    <Layout>
      <section className="bg-[url('./Images/people.png')]
        bg-cover bg-center bg-no-repeat ">
        <h1 className="text-2xl font-bold text-center text-slate-500 mb-4">
          Filter Meals
        </h1>

        <div className="flex flex-wrap gap-3 mb-4 justify-center items-center">
          <label className="text-sm font-medium text-slate-600">
            Mode:
          </label>
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value);
              setValue("");
            }}
            className="px-3 py-2 bg-slate-900 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="c">Category</option>
            <option value="a">Area</option>
            <option value="i">Ingredient</option>
          </select>

          <select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="px-3 py-2 bg-slate-900 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select...</option>
            {options.map((opt) => (
              <option
                key={
                  opt.strCategory ||
                  opt.strArea ||
                  opt.strIngredient
                }
                value={
                  opt.strCategory ||
                  opt.strArea ||
                  opt.strIngredient
                }
              >
                {opt.strCategory ||
                  opt.strArea ||
                  opt.strIngredient}
              </option>
            ))}
          </select>
        </div>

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

export default FilterPage;
