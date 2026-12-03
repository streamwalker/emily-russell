import { Helmet } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Component, ErrorInfo, ReactNode } from "react";
import RequestPage from "./pages/RequestPage";
import SearchArea from "./pages/SearchArea";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import TermsOfService from "./pages/TermsOfService.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TRECDisclosures from "./pages/TRECDisclosures.tsx";
import ClientLogin from "./pages/ClientLogin.tsx";
import ClientPortal from "./pages/ClientPortal.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import AdminLeads from "./pages/AdminLeads.tsx";
import ChangeEmail from "./pages/ChangeEmail.tsx";
import PortalDashboard from "./pages/PortalDashboard.tsx";
import BuyerRepAgreement from "./pages/BuyerRepAgreement.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import Unsubscribe from "./pages/Unsubscribe.tsx";
import RentVsBuy from "./pages/RentVsBuy.tsx";
import FairHousing from "./pages/FairHousing.tsx";
import Communities from "./pages/Communities.tsx";
import RedbirdRanchSchoolZones from "./pages/RedbirdRanchSchoolZones.tsx";
import PcsLackland from "./pages/PcsLackland.tsx";
import PropertyTaxEscrow from "./pages/PropertyTaxEscrow.tsx";
import BuyerGuide from "./pages/BuyerGuide.tsx";
import buyerGuides from "./data/buyerGuides.json";

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background p-8">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-heading text-foreground">Something went wrong</h1>
            <p className="text-muted-foreground">Please refresh the page to try again.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-primary-foreground text-sm"
            >
              Refresh
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <Helmet>
      <title>Emily Russell | San Antonio REALTOR® | Homes for Sale</title>
      <meta name="description" content="Emily Russell is a licensed San Antonio REALTOR® specializing in buying, selling, and relocation in Alamo Ranch, Stone Oak, Helotes, and Hill Country." />
      <meta property="og:url" content="https://alamocitydesigns.com/" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Emily Russell | San Antonio REALTOR® | Homes for Sale" />
      <meta property="og:description" content="Emily Russell is a licensed San Antonio REALTOR® specializing in buying, selling, and relocation in Alamo Ranch, Stone Oak, Helotes, and Hill Country." />
      <meta name="twitter:title" content="Emily Russell | San Antonio REALTOR® | Homes for Sale" />
      <meta name="twitter:description" content="Emily Russell is a licensed San Antonio REALTOR® specializing in buying, selling, and relocation in Alamo Ranch, Stone Oak, Helotes, and Hill Country." />
    </Helmet>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/quick-move-ins" element={<RequestPage weekly/>}/>
            <Route path="/home-value" element={<RequestPage/>}/>
            <Route path="/comparison-request" element={<RequestPage calculator/>}/>
            <Route path="/search-areas/:slug" element={<SearchArea />} />
            <Route path="/communities" element={<Communities />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/trec" element={<TRECDisclosures />} />
            <Route path="/portal/login" element={<ClientLogin />} />
            <Route path="/portal/reset-password" element={<ResetPassword />} />
            <Route path="/portal/change-email" element={<ProtectedRoute><ChangeEmail /></ProtectedRoute>} />
            <Route path="/portal/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/portal/admin/leads" element={<ProtectedRoute><AdminLeads /></ProtectedRoute>} />
            <Route path="/portal/dashboard" element={<ProtectedRoute><PortalDashboard /></ProtectedRoute>} />
            <Route path="/portal/agreement" element={<ProtectedRoute><BuyerRepAgreement /></ProtectedRoute>} />
            <Route path="/portal" element={<ProtectedRoute><ClientPortal /></ProtectedRoute>} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />
            <Route path="/rent-vs-buy" element={<RentVsBuy />} />
            <Route path="/fair-housing" element={<FairHousing />} />
            <Route path="/redbird-ranch-school-district" element={<RedbirdRanchSchoolZones />} />
            <Route path="/pcs-lackland-redbird-ranch" element={<PcsLackland />} />
            <Route path="/san-antonio-property-tax-escrow-checklist" element={<PropertyTaxEscrow />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            {buyerGuides.map((guide) => <Route key={guide.slug} path={`/${guide.slug}`} element={<BuyerGuide guide={guide} />} />)}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
