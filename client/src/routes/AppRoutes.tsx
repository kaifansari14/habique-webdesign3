import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { AdminLayout } from '../components/layout/AdminLayout';

// Public Pages
import { HomePage } from '../pages/Home/HomePage';
import { ProjectsPage } from '../pages/Projects/ProjectsPage';
import { ProjectDetailPage } from '../pages/ProjectDetails/ProjectDetailPage';
import { ServicesPage } from '../pages/Services/ServicesPage';
import { ServiceDetailPage } from '../pages/Services/ServiceDetailPage';
import { AboutPage } from '../pages/About/AboutPage';
import { ProcessPage } from '../pages/Process/ProcessPage';
import { EstimatorPage } from '../pages/Estimator/EstimatorPage';
import { AIStudioPage } from '../pages/AIStudio/AIStudioPage';
import { ContactPage } from '../pages/Contact/ContactPage';
import { TestimonialsPage } from '../pages/Testimonials/TestimonialsPage';
import { NotFoundPage } from '../pages/NotFound/NotFoundPage';

// Admin Pages
import { AdminLoginPage } from '../pages/admin/AdminLoginPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { AdminLeadsPage } from '../pages/admin/AdminLeadsPage';
import { AdminProjectsPage } from '../pages/admin/AdminProjectsPage';
import { AdminServicesPage } from '../pages/admin/AdminServicesPage';
import { AdminFAQsPage } from '../pages/admin/AdminFAQsPage';
import { AdminTestimonialsPage } from '../pages/admin/AdminTestimonialsPage';
import { AdminAIGenerationsPage } from '../pages/admin/AdminAIGenerationsPage';
import { AdminConsultationsPage } from '../pages/admin/AdminConsultationsPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Client Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/estimator" element={<EstimatorPage />} />
        <Route path="/ai-studio" element={<AIStudioPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin Authentication */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Protected Admin Workspace */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="leads" element={<AdminLeadsPage />} />
        <Route path="projects" element={<AdminProjectsPage />} />
        <Route path="services" element={<AdminServicesPage />} />
        <Route path="faqs" element={<AdminFAQsPage />} />
        <Route path="testimonials" element={<AdminTestimonialsPage />} />
        <Route path="ai-generations" element={<AdminAIGenerationsPage />} />
        <Route path="consultations" element={<AdminConsultationsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>
    </Routes>
  );
};
