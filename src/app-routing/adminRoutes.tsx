import { Route } from "react-router-dom";
import { lazy } from "./lazyPage";
const AdminPage = lazy(() => import("../pages/AdminPage"));
const AdminProvidersPage = lazy(() => import("../pages/AdminProvidersPage"));
const AdminReviewsPage = lazy(() => import("../pages/AdminReviewsPage"));
const AdminUsersPage = lazy(() => import("../pages/AdminUsersPage"));
const AdminCategoriesPage = lazy(() => import("../pages/AdminCategoriesPage"));
const AdminStatsPage = lazy(() => import("../pages/AdminStatsPage"));
const AdminCitiesPage = lazy(() => import("../pages/AdminCitiesPage"));
const AdminSettingsPage = lazy(() => import("../pages/AdminSettingsPage"));
const AdminSponsorsPage = lazy(() => import("../pages/AdminSponsorsPage"));
const AdminPopularServicesPage = lazy(() => import("../pages/AdminPopularServicesPage"));
const AdminFaqPage = lazy(() => import("../pages/AdminFaqPage"));
const AdminMetaTagsPage = lazy(() => import("../pages/AdminMetaTagsPage"));
const AdminJobsPage = lazy(() => import("../pages/AdminJobsPage"));
const AdminHighlightsPage = lazy(() => import("../pages/AdminHighlightsPage"));
const AdminCommunityPage = lazy(() => import("../pages/AdminCommunityPage"));
const AdminBlogPage = lazy(() => import("../pages/AdminBlogPage"));
const AdminSponsorCrmPage = lazy(() => import("../pages/AdminSponsorCrmPage"));
const AdminAdSlotsPage = lazy(() => import("../pages/AdminAdSlotsPage"));
const AdminAuditLogPage = lazy(() => import("../pages/AdminAuditLogPage"));
const AdminTrashPage = lazy(() => import("../pages/AdminTrashPage"));
const AdminBackupPage = lazy(() => import("../pages/AdminBackupPage"));
const AdminHeroBannersPage = lazy(() => import("../pages/AdminHeroBannersPage"));
const AdminPwaPage = lazy(() => import("../pages/AdminPwaPage"));

export const adminRoutes = (
  <>
    <Route path="/admin" element={<AdminPage />} />
    <Route path="/admin/prestadores" element={<AdminProvidersPage />} />
    <Route path="/admin/avaliacoes" element={<AdminReviewsPage />} />
    <Route path="/admin/usuarios" element={<AdminUsersPage />} />
    <Route path="/admin/categorias" element={<AdminCategoriesPage />} />
    <Route path="/admin/estatisticas" element={<AdminStatsPage />} />
    <Route path="/admin/cidades" element={<AdminCitiesPage />} />
    <Route path="/admin/configuracoes" element={<AdminSettingsPage />} />
    <Route path="/admin/patrocinadores" element={<AdminSponsorsPage />} />
    <Route path="/admin/servicos-populares" element={<AdminPopularServicesPage />} />
    <Route path="/admin/faq" element={<AdminFaqPage />} />
    <Route path="/admin/metatags" element={<AdminMetaTagsPage />} />
    <Route path="/admin/destaques" element={<AdminHighlightsPage />} />
    <Route path="/admin/comunidade" element={<AdminCommunityPage />} />
    <Route path="/admin/vagas" element={<AdminJobsPage />} />
    <Route path="/admin/blog" element={<AdminBlogPage />} />
    <Route path="/admin/crm-patrocinadores" element={<AdminSponsorCrmPage />} />
    <Route path="/admin/slots-anuncios" element={<AdminAdSlotsPage />} />
    <Route path="/admin/auditoria" element={<AdminAuditLogPage />} />
    <Route path="/admin/backup" element={<AdminBackupPage />} />
    <Route path="/admin/lixeira" element={<AdminTrashPage />} />
    <Route path="/admin/hero-banners" element={<AdminHeroBannersPage />} />
    <Route path="/admin/pwa" element={<AdminPwaPage />} />
  </>
);
