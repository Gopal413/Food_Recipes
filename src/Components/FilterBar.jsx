import React from "react";


function FilterBar({ mode, setMode, value, setValue, options }) {
  return (
    <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
     
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-slate-100">
          Filter meals
        </h2>
        <p className="text-xs text-slate-400">
          Choose filter type, then pick a value to see matching meals from TheMealDB API.
        </p>
      </div>

    
      <div className="flex flex-wrap items-center gap-2">
        {/* Mode selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-300">
            Filter by:
          </label>
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value);
              setValue(""); // reset previous value when mode changes
            }}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="c">Category</option>
            <option value="a">Area</option>
            <option value="i">Ingredient</option>
          </select>
        </div>

        
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-300">
            Value:
          </label>
          <select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="min-w-[180px] px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select…</option>
            {options.map((opt) => {
              const key =
                opt.strCategory || opt.strArea || opt.strIngredient;
              return (
                <option key={key} value={key}>
                  {key}
                </option>
              );
            })}
          </select>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
