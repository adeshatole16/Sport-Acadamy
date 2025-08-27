import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedPageWrapper from "./components/AnimatedPageWrapper";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import EventPage from "./pages/EventPage";
import RegisterForm from "./pages/RegisterForm";
import PaymentPage from "./pages/PaymentPage";
import StudentDashboard from "./pages/StudentDashboard";
import CoachDashboard from "./pages/CoachDashboard";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-6">
        <AnimatePresence mode="wait" initial={false}>
          <AnimatedPageWrapper key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/events/:id" element={<EventPage />} />
              <Route path="/register/:eventId" element={<RegisterForm />} />
              <Route path="/payment/:registrationId" element={<PaymentPage />} />
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/coach" element={<CoachDashboard />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </AnimatedPageWrapper>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
