// src/components/SearchForm.jsx
import { useMeals } from "../Context/MealContext";

function SearchForm({ onSubmit }) {
  const {
    searchText,
    setSearchText,
    searchLetter,
    setSearchLetter,
  } = useMeals();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6"
    >
      <input
        type="text"
        placeholder="Search by meal name..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full md:w-72 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />

      <div className="flex items-center gap-2">
        <input
          type="text"
          maxLength={1}
          placeholder="First letter"
          value={searchLetter}
          onChange={(e) => setSearchLetter(e.target.value.slice(0, 1))}
          className="w-25 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-800 transition-colors"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
