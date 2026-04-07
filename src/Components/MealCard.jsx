// src/components/MealCard.jsx
import { Link } from "react-router-dom";

function MealCard({ meal }) {
  return (
    <article className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="overflow-hidden">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-44 object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold text-slate-900 mb-1">
          {meal.strMeal}
        </h2>
        <p className="text-sm text-slate-600 mb-2">
          {meal.strArea} • {meal.strCategory}
        </p>
        <div className="mt-auto flex justify-between items-center">
          <Link
            to={`/meals/${meal.idMeal}`}
            className="text-xs font-medium text-emerald-500 hover:text-emerald-700"
          >
            View details
          </Link>
          <span className="text-[10px] text-slate-600">
            ID: {meal.idMeal}
          </span>
        </div>
      </div>
    </article>
  );
}

export default MealCard;
