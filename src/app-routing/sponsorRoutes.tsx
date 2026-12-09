import { Route } from "react-router-dom";
import { lazy } from "./lazyPage";
import ModuleBoundary from "../components/ModuleBoundary";
const SponsorDashboardPage = lazy(() => import("../pages/sponsor/SponsorDashboardPage"));
const SponsorBannersPage = lazy(() => import("../pages/sponsor/SponsorBannersPage"));
const SponsorCampaignsPage = lazy(() => import("../pages/sponsor/SponsorCampaignsPage"));
const SponsorMetricsPage = lazy(() => import("../pages/sponsor/SponsorMetricsPage"));
const SponsorContractsPage = lazy(() => import("../pages/sponsor/SponsorContractsPage"));
const SponsorNotificationsPage = lazy(() => import("../pages/sponsor/SponsorNotificationsPage"));
const SponsorDataPage = lazy(() => import("../pages/sponsor/SponsorDataPage"));

export const sponsorRoutes = (
  <>
    <Route path="/sponsor-panel" element={<ModuleBoundary moduleName="CRM Patrocinador"><SponsorDashboardPage /></ModuleBoundary>} />
    <Route path="/sponsor-panel/banners" element={<ModuleBoundary moduleName="CRM Patrocinador"><SponsorBannersPage /></ModuleBoundary>} />
    <Route path="/sponsor-panel/campanhas" element={<ModuleBoundary moduleName="CRM Patrocinador"><SponsorCampaignsPage /></ModuleBoundary>} />
    <Route path="/sponsor-panel/metricas" element={<ModuleBoundary moduleName="CRM Patrocinador"><SponsorMetricsPage /></ModuleBoundary>} />
    <Route path="/sponsor-panel/contratos" element={<ModuleBoundary moduleName="CRM Patrocinador"><SponsorContractsPage /></ModuleBoundary>} />
    <Route path="/sponsor-panel/notificacoes" element={<ModuleBoundary moduleName="CRM Patrocinador"><SponsorNotificationsPage /></ModuleBoundary>} />
    <Route path="/sponsor-panel/dados" element={<ModuleBoundary moduleName="CRM Patrocinador"><SponsorDataPage /></ModuleBoundary>} />
  </>
);
