/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/Home";

const MenuPage = lazy(() => import("./pages/Menu"));
const LocationsPage = lazy(() => import("./pages/Locations"));
const GuidePage = lazy(() => import("./pages/Guide"));
const ItemDetailPage = lazy(() => import("./pages/ItemDetail"));
const HiringPage = lazy(() => import("./pages/Hiring"));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-[#f6fcfd] px-6 text-sm font-bold text-ocean-700">
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/hiring" element={<HiringPage />} />
            <Route path="/menu/:id" element={<ItemDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
