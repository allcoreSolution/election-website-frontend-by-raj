import { lazy, Suspense } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import OurWork from './pages/OurWork';
import ProjectDetails from './pages/ProjectDetails';
import Team from './pages/Team';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Consultation from './pages/Consultation';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/common/ErrorBoundary';

// Admin panel is code-split: public visitors never download it.
const Login = lazy(() => import('./admin/pages/Login'));
const Dashboard = lazy(() => import('./admin/pages/Dashboard'));
const ResourcePage = lazy(() => import('./admin/pages/ResourcePage'));
const SettingsPage = lazy(() => import('./admin/pages/SettingsPage'));
const MediaPage = lazy(() => import('./admin/pages/MediaPage'));
const ProfilePage = lazy(() => import('./admin/pages/ProfilePage'));
const EmailPage = lazy(() => import('./admin/pages/EmailPage'));
const Protected = lazy(() => import('./admin/AdminLayout').then((m) => ({ default: m.Protected })));

const AdminRoot = () => <AuthProvider><Outlet /></AuthProvider>;

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="grid min-h-[50vh] place-items-center text-muted">Loading…</div>}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetails />} />
            <Route path="our-work" element={<OurWork />} />
            <Route path="our-work/:slug" element={<ProjectDetails />} />
            <Route path="team" element={<Team />} />
            <Route path="careers" element={<Careers />} />
            <Route path="contact" element={<Contact />} />
            <Route path="book-consultation" element={<Consultation />} />
            <Route path="privacy-policy" element={<Legal type="privacy" />} />
            <Route path="terms-and-conditions" element={<Legal type="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/admin" element={<AdminRoot />}>
            <Route path="login" element={<Login />} />
            <Route element={<Protected />}>
              <Route index element={<Dashboard />} />
              <Route path="content" element={<SettingsPage kind="content" />} />
              <Route path="seo" element={<SettingsPage kind="seo" />} />
              <Route path="settings" element={<SettingsPage kind="settings" />} />
              <Route path="media" element={<MediaPage />} />
              <Route path="email" element={<EmailPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path=":resource" element={<ResourcePage />} />
            </Route>
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
