import { Route } from "react-router-dom";
import { lazy } from "./lazyPage";
import Index from "../pages/Index";
const SearchPage = lazy(() => import("../pages/SearchPage"));
const CategoryPage = lazy(() => import("../pages/CategoryPage"));
const ProviderProfile = lazy(() => import("../pages/ProviderProfile"));
const LoginPage = lazy(() => import("../pages/LoginPage"));
const SignupPage = lazy(() => import("../pages/SignupPage"));
const JobsPage = lazy(() => import("../pages/JobsPage"));
const JobDetailPage = lazy(() => import("../pages/JobDetailPage"));
const PopularServicePage = lazy(() => import("../pages/PopularServicePage"));
const SeoPage = lazy(() => import("../pages/SeoPage"));
const CityPage = lazy(() => import("../pages/CityPage"));
const CitiesListPage = lazy(() => import("../pages/CitiesListPage"));
const CategoriesListPage = lazy(() => import("../pages/CategoriesListPage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const ResetPasswordPage = lazy(() => import("../pages/ResetPasswordPage"));
const SitemapRedirect = lazy(() => import("../pages/SitemapRedirect"));
const ServiceDetailPage = lazy(() => import("../pages/ServiceDetailPage"));
const FaqPage = lazy(() => import("../pages/FaqPage"));
const BlogPage = lazy(() => import("../pages/BlogPage"));
const BlogPostPage = lazy(() => import("../pages/BlogPostPage"));
const NotFound = lazy(() => import("../pages/NotFound"));
const PrivacyPage = lazy(() => import("../pages/PrivacyPage"));
const TermsPage = lazy(() => import("../pages/TermsPage"));
const CookiesPage = lazy(() => import("../pages/CookiesPage"));

export const publicEntryRoutes = (
  <>
    <Route path="/" element={<Index />} />
    <Route path="/index" element={<Index />} />
    <Route path="/buscar" element={<SearchPage />} />
    <Route path="/categoria/:slug" element={<CategoryPage />} />
    <Route path="/profissional/:slug" element={<ProviderProfile />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/cadastro" element={<SignupPage />} />
    <Route path="/vagas" element={<JobsPage />} />
    <Route path="/vaga/:slug" element={<JobDetailPage />} />
  </>
);

export const publicContentRoutes = (
  <>
    <Route path="/blog" element={<BlogPage />} />
    <Route path="/blog/:slug" element={<BlogPostPage />} />
    <Route path="/servico/:slug" element={<PopularServicePage />} />
    <Route path="/servico-detalhe/:id" element={<ServiceDetailPage />} />
    <Route path="/cidade/:slug" element={<CityPage />} />
    <Route path="/cidades" element={<CitiesListPage />} />
    <Route path="/categorias" element={<CategoriesListPage />} />
    <Route path="/faq" element={<FaqPage />} />
    <Route path="/privacidade" element={<PrivacyPage />} />
    <Route path="/termos" element={<TermsPage />} />
    <Route path="/cookies" element={<CookiesPage />} />
    <Route path="/sobre" element={<AboutPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />
    <Route path="/sitemap" element={<SitemapRedirect />} />
    <Route path="/sitemap.xml" element={<SitemapRedirect />} />
  </>
);

export const fallbackRoutes = (
  <>
    <Route path="/:slug" element={<SeoPage />} />
    <Route path="*" element={<NotFound />} />
  </>
);
