/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import EntryPage from "./pages/Entry";
import ChristiansburgPage from "./pages/Christiansburg";
import BlacksburgPage from "./pages/Blacksburg";
import ExpressPage from "./pages/Express";
import MenuPage from "./pages/Menu";
import LocationsPage from "./pages/Locations";
import GuidePage from "./pages/Guide";
import ItemDetailPage from "./pages/ItemDetail";
import HiringPage from "./pages/Hiring";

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
          <Route path="*" element={<EntryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
