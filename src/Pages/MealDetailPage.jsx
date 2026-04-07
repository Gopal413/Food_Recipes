// src/pages/MealDetailPage.jsx
import { useParams, Link } from "react-router-dom";
import Layout from "../Layout/Layout";
import useFetch from "../hooks/UseFetch";

function buildLookupUrl(id) {
  return `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
}

function MealDetailPage() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(buildLookupUrl(id));
  const meal = data?.meals?.[0] || null;

  return (
    <Layout>
      {loading && <p>Loading meal...</p>}
      {error && <p className="text-red-600">Error: {error.message}</p>}
      {!loading && !meal && <p>Meal not found.</p>}
      {meal && (
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl overflow-hidden shadow-sm">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-slate-400">
              {meal.strMeal}
            </h1>
            <p className="text-slate-500">
              {meal.strArea} • {meal.strCategory}
            </p>
            <div>
              <h2 className="font-semibold text-slate-400 mb-1">
                Instructions
              </h2>
              <p className="text-sm text-slate-500 whitespace-pre-line">
                {meal.strInstructions}
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-slate-400 mb-1">
                Ingredients
              </h2>
              <ul className="list-disc list-inside text-sm text-slate-500">
                {Array.from({ length: 20 }).map((_, i) => {
                  const idx = i + 1;
                  const ing = meal[`strIngredient${idx}`];
                  const measure = meal[`strMeasure${idx}`];
                  if (!ing) return null;
                  return (
                    <li>
                      {ing} {measure && `- ${measure}`}
                    </li>
                  );
                })}
              </ul>
            </div>

            <Link to="/search" className="text-emerald-600 text-sm">
              ← Back to search
            </Link>
          </div>
        </section>
      )}
    </Layout>
  );
}

export default MealDetailPage;
