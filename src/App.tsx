import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Hero from './components/Home/Hero';
import FeaturedReports from './components/Home/FeaturedReports';
import ReportList from './components/Reports/ReportList';
import ReportDetail from './components/Reports/ReportDetail';
import Cart from './components/Cart/Cart';
import AuthForm from './components/Auth/AuthForm';
import Checkout from './components/Checkout/Checkout';
import UserProfile from './components/User/UserProfile';
import AdminPanel from './components/Admin/AdminPanel';

type Page = 'home' | 'reports' | 'report-detail' | 'cart' | 'auth' | 'checkout' | 'profile' | 'purchases' | 'admin' | 'success';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'report-detail') {
      setSelectedReportId(null);
    }
  };

  const handleViewReport = (reportId: string) => {
    setSelectedReportId(reportId);
    setCurrentPage('report-detail');
  };

  const handleCheckoutComplete = () => {
    setCurrentPage('success');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <FeaturedReports onNavigate={handleNavigate} onViewReport={handleViewReport} />
          </>
        );
      case 'reports':
        return (
          <ReportList 
            searchQuery={searchQuery}
            onViewReport={handleViewReport}
          />
        );
      case 'report-detail':
        return selectedReportId ? (
          <ReportDetail 
            reportId={selectedReportId}
            onBack={() => handleNavigate('reports')}
          />
        ) : (
          <div className="py-16 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Report not found</h2>
          </div>
        );
      case 'cart':
        return (
          <Cart 
            onBack={() => handleNavigate('reports')}
            onCheckout={() => handleNavigate('checkout')}
            onNavigate={handleNavigate}
          />
        );
      case 'auth':
        return <AuthForm onBack={() => handleNavigate('home')} />;
      case 'checkout':
        return (
          <Checkout 
            onBack={() => handleNavigate('cart')}
            onComplete={handleCheckoutComplete}
          />
        );
      case 'profile':
      case 'purchases':
        return <UserProfile onBack={() => handleNavigate('home')} />;
      case 'admin':
        return <AdminPanel onBack={() => handleNavigate('home')} />;
      case 'success':
        return (
          <div className="py-16">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Purchase Successful!</h2>
              <p className="text-lg text-gray-600 mb-8">
                Thank you for your purchase. Your reports are now available for download.
              </p>
              <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
                <button
                  onClick={() => handleNavigate('purchases')}
                  className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  View My Reports
                </button>
                <button
                  onClick={() => handleNavigate('reports')}
                  className="w-full sm:w-auto bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <FeaturedReports onNavigate={handleNavigate} onViewReport={handleViewReport} />
          </>
        );
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header 
            currentPage={currentPage}
            onNavigate={handleNavigate}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          
          <main className="flex-1">
            {renderPage()}
          </main>
          
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;