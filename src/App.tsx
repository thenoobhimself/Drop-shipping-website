import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import ReservationPage from './ReservationPage';
import ConfirmationPage from './ConfirmationPage';
import FAQPage from './FAQPage';
import ContactPage from './ContactPage';
import Header from './Header';
import Footer from './Footer';
import { ReservationProvider } from './ReservationContext';

function App() {
  return (
    <ReservationProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/reserver" element={<ReservationPage />} />
              <Route path="/confirmation" element={<ConfirmationPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ReservationProvider>
  );
}

export default App;