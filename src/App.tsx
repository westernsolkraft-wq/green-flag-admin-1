import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { WebsiteLayout } from "./components/website/WebsiteLayout";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import AdminLayout from "./components/admin/AdminLayout";

// Website Pages
import HomePage from "./pages/website/HomePage";
import AboutPage from "./pages/website/AboutPage";
import ProductsPage from "./pages/website/ProductsPage";
import ProductDetailPage from "./pages/website/ProductDetailPage";
import ServicesPage from "./pages/website/ServicesPage";
import OnlineWarrantyPage from "./pages/website/OnlineWarrantyPage";
import WarrantyPreviewPage from "./pages/website/WarrantyPreviewPage";
import ContactPage from "./pages/website/ContactPage";
import DealerPage from "./pages/website/DealerPage";
import FeedbackPage from "./pages/website/FeedbackPage";
import ViewPdfPage from "./pages/website/ViewPdfPage";
import NotFound from "./pages/NotFound";

// Admin Pages
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import GlobalSettings from "./pages/admin/GlobalSettings";
import AdminProducts from "./pages/admin/AdminProducts";
import SubsidyStates from "./pages/admin/SubsidyStates";
import AdminReviews from "./pages/admin/AdminReviews";
import HomepageControl from "./pages/admin/HomepageControl";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Website Routes */}
            <Route element={<WebsiteLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/products/:slug/:modelSlug" element={<ProductDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/online-warranty" element={<OnlineWarrantyPage />} />
              <Route path="/warranty-preview" element={<WarrantyPreviewPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/dealer" element={<DealerPage />} />
              <Route path="/feedback" element={<FeedbackPage />} />
            </Route>
            <Route path="/view-pdf" element={<ViewPdfPage />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/global-settings" element={<GlobalSettings />} />
                <Route path="/admin/products" element={<AdminProducts />} />
                <Route path="/admin/subsidy" element={<SubsidyStates />} />
                <Route path="/admin/reviews" element={<AdminReviews />} />
                <Route path="/admin/homepage" element={<HomepageControl />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
