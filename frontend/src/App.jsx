import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuth, SignedIn } from '@clerk/clerk-react';
import { setAuthToken } from './services/api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Listings from './pages/Listings';
import ListingDetails from './pages/ListingDetails';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import Dashboard from './pages/Dashboard';
import ListingForm from './pages/ListingForm';

// Wrapper to handle auth token sync
const AppContent = () => {
  const { getToken } = useAuth();

  useEffect(() => {
    const syncToken = async () => {
      const token = await getToken();
      setAuthToken(token);
    };
    // Sync on mount and when auth state changes (handled by Clerk internally, but good to check)
    const interval = setInterval(syncToken, 1000 * 55); // Refresh every 55s
    syncToken();
    return () => clearInterval(interval);
  }, [getToken]);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/listings/:id" element={<ListingDetails />} />
          <Route path="/login/*" element={<SignInPage />} />
          <Route path="/register/*" element={<SignUpPage />} />
          <Route path="/dashboard" element={
            <SignedIn>
              <Dashboard />
            </SignedIn>
          } />
          <Route path="/dashboard/add" element={
            <SignedIn>
              <ListingForm />
            </SignedIn>
          } />
          <Route path="/dashboard/edit/:id" element={
            <SignedIn>
              <ListingForm />
            </SignedIn>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <AppContent />
      </div>
    </Router>
  );
}

export default App;
