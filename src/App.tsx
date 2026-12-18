/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

const EntryPage = lazy(() => import("./pages/Entry"));
const ChristiansburgPage = lazy(() => import("./pages/Christiansburg"));
const BlacksburgPage = lazy(() => import("./pages/Blacksburg"));
const ExpressPage = lazy(() => import("./pages/Express"));
const MenuPage = lazy(() => import("./pages/Menu"));
const LocationsPage = lazy(() => import("./pages/Locations"));
const GuidePage = lazy(() => import("./pages/Guide"));
const ItemDetailPage = lazy(() => import("./pages/ItemDetail"));
const HiringPage = lazy(() => import("./pages/Hiring"));
const NotFoundPage = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<EntryPage />} />
          <Route path="/christiansburg" element={<ChristiansburgPage />} />
          <Route path="/locations/christiansburg" element={<ChristiansburgPage />} />
          <Route path="/blacksburg" element={<BlacksburgPage />} />
          <Route path="/locations/blacksburg" element={<BlacksburgPage />} />
          <Route path="/express" element={<ExpressPage />} />
          <Route path="/greensboro" element={<ExpressPage />} />
          <Route path="/locations/greensboro" element={<ExpressPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/hiring" element={<HiringPage />} />
          <Route path="/menu/:id" element={<ItemDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
