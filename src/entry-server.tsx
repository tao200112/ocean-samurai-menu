import { renderToString } from "react-dom/server";
import { StaticRouter, Routes, Route } from "react-router-dom";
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
import NotFoundPage from "./pages/NotFound";
import menuData from "../data/menu-completed.json";
import { getItemSeo, getNotFoundSeo, getRouteSeo, HOMEPAGE_FAQS } from "./lib/seo";
import { getStructuredDataForRoute } from "./lib/structuredData";

export function renderRoute(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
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
    </StaticRouter>
  );

  const normalized = url !== "/" ? url.replace(/\/+$/, "") : "/";
  if (normalized.startsWith("/menu/")) {
    const id = normalized.slice("/menu/".length);
    const item = menuData.find((entry) => entry.id === id);
    if (item) {
      return {
        html,
        seo: getItemSeo(item),
        structuredData: getStructuredDataForRoute(normalized, { menuItem: item }),
      };
    }
    return {
      html,
      seo: getNotFoundSeo(normalized),
      structuredData: null,
    };
  }

  return {
    html,
    seo: getRouteSeo(normalized),
    structuredData: getStructuredDataForRoute(normalized, {
      faqs: normalized === "/" ? HOMEPAGE_FAQS : undefined,
    }),
  };
}

export function getMenuItemIds(): string[] {
  return menuData.map((item) => item.id);
}
