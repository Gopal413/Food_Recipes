// src/pages/Home.jsx
import Layout from "../Layout/Layout";
import useFetch from "../hooks/UseFetch";
import MealCard from "../Components/MealCard";

const RANDOM_URL = "https://www.themealdb.com/api/json/v1/1/random.php";

function Home() {
  const { data, loading, error } = useFetch(RANDOM_URL);
  const randomMeal = data?.meals?.[0] || null;

  return (
    // <div
    //   className="
    //     min-h-screen
    //     bg-[url('/Images/Hotel.png')]
    //     bg-cover bg-center bg-no-repeat
    //   "
    // >
    //   {/* Optional overlay for darkening */}
    //   <div className="min-h-screen bg-slate-950/70">
    <Layout>
      <section className="space-y-6  min-h-screen
        bg-[url('/Images/Hotel.png')]
        bg-cover bg-center bg-no-repeat">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-400">
            Discover Meals from Around the World
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Search meals by name, explore by first letter, filter by category,
            country, or ingredients, and view full recipes.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-400 text-center">
            Random inspiration
          </h2>
          {loading && <p className="text-center">Loading random meal...</p>}
          {error && (
            <p className="text-center text-red-600">
              Error: {error.message}
            </p>
          )}
          {randomMeal && (
            <div className="max-w-md mx-auto">
              <MealCard meal={randomMeal} />
            </div>
          )}
        </div>
      </section>
    </Layout>
    // </div>
    // </div>
  );
}

export default Home;
