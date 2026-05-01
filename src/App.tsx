import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from './components/layout/Layout';

// Lazy-loaded pages
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'));
const RulesPage = lazy(() => import('./pages/RulesPage'));
const MembershipPage = lazy(() => import('./pages/MembershipPage'));
const ComplaintPage = lazy(() => import('./pages/ComplaintPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="inline-block w-12 h-12 border-4 border-saffron-400 border-t-transparent rounded-full animate-spin mb-4" />
      <p className="text-gray-500 text-sm">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="news/:id" element={<NewsPage />} />
            <Route path="activities" element={<ActivitiesPage />} />
            <Route path="rules-regulations" element={<RulesPage />} />
            <Route path="membership" element={<MembershipPage />} />
            <Route path="complaint" element={<ComplaintPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
