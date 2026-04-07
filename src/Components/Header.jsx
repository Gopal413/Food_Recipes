// // src/components/Header.jsx
// import { Link, NavLink } from "react-router-dom";

// function Header() {
//   const baseLink =
//     "px-2 py-1 rounded text-sm transition-colors duration-200";

//   return (
//     <header className="bg-white shadow-sm">
//       <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
//         <Link to="/" className="text-xl font-bold text-emerald-600">
//           Meal Explorer
//         </Link>

//         <nav className="flex gap-3">
//           <NavLink
//             to="/"
//             className={({ isActive }) =>
//               `${baseLink} ${
//                 isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-600"
//               }`
//             }
//           >
//             Home
//           </NavLink>
//           <NavLink
//             to="/search"
//             className={({ isActive }) =>
//               `${baseLink} ${
//                 isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-600"
//               }`
//             }
//           >
//             Search
//           </NavLink>
//           <NavLink
//             to="/categories"
//             className={({ isActive }) =>
//               `${baseLink} ${
//                 isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-600"
//               }`
//             }
//           >
//             Categories
//           </NavLink>
//           <NavLink
//             to="/filter"
//             className={({ isActive }) =>
//               `${baseLink} ${
//                 isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-600"
//               }`
//             }
//           >
//             Filter
//           </NavLink>
//         </nav>
//       </div>
//     </header>
//   );
// }

// export default Header;

// src/components/Header.jsx
import { Link, NavLink } from "react-router-dom";

function Header() {
  const baseLink =
    "relative px-3 py-1 text-sm font-medium transition-colors duration-200";

  const getLinkClass = ({ isActive }) =>
    `${baseLink} ${
      isActive
        ? "text-emerald-300"
        : "text-slate-300 hover:text-white"
    }`;

  return (
    <header className=" w-full bg-blue-700 border border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo / brand */}
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950 font-bold">
            M
          </span>
          <span className="text-lg font-semibold text-slate-100 tracking-tight">
            Meal Explorer
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          <NavLink to="/" className={getLinkClass}>
            {({ isActive }) => (
              <span className="inline-flex flex-col items-center">
                <span>Home</span>
                {isActive && (
                  <span className="mt-0.5 h-0.5 w-6 rounded-full bg-emerald-400" />
                )}
              </span>
            )}
          </NavLink>

          <NavLink to="/search" className={getLinkClass}>
            {({ isActive }) => (
              <span className="inline-flex flex-col items-center">
                <span>Search</span>
                {isActive && (
                  <span className="mt-0.5 h-0.5 w-6 rounded-full bg-emerald-400" />
                )}
              </span>
            )}
          </NavLink>

          <NavLink to="/categories" className={getLinkClass}>
            {({ isActive }) => (
              <span className="inline-flex flex-col items-center">
                <span>Categories</span>
                {isActive && (
                  <span className="mt-0.5 h-0.5 w-6 rounded-full bg-emerald-400" />
                )}
              </span>
            )}
          </NavLink>

          <NavLink to="/filter" className={getLinkClass}>
            {({ isActive }) => (
              <span className="inline-flex flex-col items-center">
                <span>Filter</span>
                {isActive && (
                  <span className="mt-0.5 h-0.5 w-6 rounded-full bg-emerald-400" />
                )}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;

