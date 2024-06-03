import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";

import Logo from "./assets/svg/Logo";
import "./main.scss";
import { BrowserRouter as Router } from "react-router-dom";

// import App from "./App.jsx";

import "./i18n";
import Layout from "./components/layout/Layout.jsx";

export default function PageFallback() {
  return (
    <div className="suspenseLoader">
      <div className="suspenseLoaderLogo">
        <Logo />
      </div>
    </div>
  );
}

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
    <Suspense fallback={<PageFallback />}>
      <Router>
        <Layout />
      </Router>
    </Suspense>
  </React.StrictMode>
);
