// src/pages/CategoriesPage.jsx
import Layout from "../Layout/Layout";
import useFetch from "../hooks/UseFetch";

const CATEGORIES_URL =
  "https://www.themealdb.com/api/json/v1/1/categories.php";

function CategoriesPage() {
  const { data, loading, error } = useFetch(CATEGORIES_URL);
  const categories = data?.categories || [];

  return (
    <Layout>
      <section className="bg-[url('./Images/outdoor.png')]
        bg-cover bg-origin-content bg-no-repeat">
        <h1 className="text-2xl font-bold text-slate-500 mb-4">
          Meal Categories
        </h1>

        {loading && <p>Loading categories...</p>}
        {error && <p className="text-red-600">Error: {error.message}</p>}

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <article
              key={cat.idCategory}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
            >
              <img
                src={cat.strCategoryThumb}
                alt={cat.strCategory}
                className="w-full h-40 object-cover"
              />
              <div className="p-4 space-y-2">
                <h2 className="text-lg font-semibold text-slate-900">
                  {cat.strCategory}
                </h2>
                <p className="text-xs text-slate-600 line-clamp-3">
                  {cat.strCategoryDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default CategoriesPage;
