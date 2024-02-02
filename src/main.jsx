import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";

import "./main.scss";
import { BrowserRouter as Router } from "react-router-dom";

// import App from "./App.jsx";

import "./i18n";
import Layout from "./components/layout/Layout.jsx";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       {
//         index: true,
//         element: <HomePage />,
//       },
//       {
//         path: "/about",
//         element: <AboutPage />,
//       },
//     ],
//   },
// ]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* <Suspense fallback="...is loading"> */}
    <Suspense>
      <Router>
        <Layout />
      </Router>
    </Suspense>
  </React.StrictMode>
);
