// // src/layout/Layout.jsx
// import Header from "../Components/Header";

// function Layout({ children }) {
//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Header />
//       <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
//     </div>
//   );
// }

// export default Layout;

import Header from "../Components/Header";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
     
      <Header />

      
      <main className="flex-1">
        <div className=" mx-auto w-full px-4 py-6 md:py-8">
          {children}
        </div>
      </main>

      
      <footer className="border-t border-slate-800 bg-slate-900">
        <div className="max-w-6xl mx-auto w-full px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Meal Explorer. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Built with React, Tailwind CSS, and TheMealDB API.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
