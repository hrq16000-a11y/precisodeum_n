import { Route } from "react-router-dom";
import { lazy } from "./lazyPage";
import ProtectedRoute from "../components/ProtectedRoute";
const DashboardPage = lazy(() => import("../pages/DashboardPage"));
const DashboardProfilePage = lazy(() => import("../pages/DashboardProfilePage"));
const DashboardServicesPage = lazy(() => import("../pages/DashboardServicesPage"));
const DashboardReviewsPage = lazy(() => import("../pages/DashboardReviewsPage"));
const DashboardLeadsPage = lazy(() => import("../pages/DashboardLeadsPage"));
const DashboardPlanPage = lazy(() => import("../pages/DashboardPlanPage"));
const DashboardMyPagePage = lazy(() => import("../pages/DashboardMyPagePage"));
const DashboardJobsPage = lazy(() => import("../pages/DashboardJobsPage"));
const DashboardCommunityPage = lazy(() => import("../pages/DashboardCommunityPage"));
const DashboardNotificationsPage = lazy(() => import("../pages/DashboardNotificationsPage"));

export const dashboardRoutes = (
  <>
    <Route path="/dashboard" element={<DashboardPage />} />
    <Route path="/dashboard/perfil" element={<DashboardProfilePage />} />
    <Route path="/dashboard/servicos" element={<ProtectedRoute allowedTypes={['provider']}><DashboardServicesPage /></ProtectedRoute>} />
    <Route path="/dashboard/avaliacoes" element={<ProtectedRoute allowedTypes={['provider']}><DashboardReviewsPage /></ProtectedRoute>} />
    <Route path="/dashboard/leads" element={<ProtectedRoute allowedTypes={['provider']}><DashboardLeadsPage /></ProtectedRoute>} />
    <Route path="/dashboard/plano" element={<ProtectedRoute allowedTypes={['provider']}><DashboardPlanPage /></ProtectedRoute>} />
    <Route path="/dashboard/minha-pagina" element={<ProtectedRoute allowedTypes={['provider']}><DashboardMyPagePage /></ProtectedRoute>} />
    <Route path="/dashboard/vagas" element={<ProtectedRoute allowedTypes={['provider', 'rh']}><DashboardJobsPage /></ProtectedRoute>} />
    <Route path="/dashboard/comunidade" element={<DashboardCommunityPage />} />
    <Route path="/dashboard/notificacoes" element={<DashboardNotificationsPage />} />
  </>
);
