import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/Home/HomePage';
import CommunityPage from './pages/Community/CommunityPage';
import MarketplacePage from './pages/Marketplace/MarketplacePage';
import ConsultantPage from './pages/Consultant/ConsultantPage';
import ProfilePage from './pages/Profile/ProfilePage';
import LoginPage from './pages/Auth/LoginPage';
import SignupPage from './pages/Auth/SignupPage';
import LandingPage from './pages/Landing/LandingPage';
import ProtectedRoute from './components/Auth/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="community" element={<CommunityPage />} />
            <Route path="marketplace" element={<MarketplacePage />} />
            <Route path="consultant" element={<ConsultantPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
