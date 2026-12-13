import { useEffect, type ReactNode } from "react";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { AppProvider, useApp } from "./context/AppContext";
import { AppChrome, DashboardLayout } from "./components/layout";
import {
  AboutPage,
  BlogPage,
  CategoriesPage,
  ContactPage,
  CourseDetailsPage,
  ExploreCoursesPage,
  HomePage,
  InstructorProfilePage,
  InstructorsPage,
  LearningPathsPage,
  NotFoundPage,
  PricingPage,
} from "./pages/MarketingPages";
import {
  AchievementsPage,
  AssignmentsPage,
  CertificatesPage,
  DashboardPage,
  LearningPlayerPage,
  MyCoursesPage,
  QuizzesPage,
  SettingsPage,
} from "./pages/StudentPages";

function AnimatedOutlet() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      key={location.pathname}
      initial={reducedMotion ? false : { opacity: 0, y: 9 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
    >
      <Outlet />
    </motion.div>
  );
}

function RouteScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function ThemeFrame({ children }: { children: ReactNode }) {
  const { theme } = useApp();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return <div className="app-shell" data-theme={theme}>{children}</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ThemeFrame>
          <RouteScrollReset />
          <Routes>
            <Route element={<AppChrome><AnimatedOutlet /></AppChrome>}>
              <Route path="/" element={<HomePage />} />
              <Route path="/courses" element={<ExploreCoursesPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
              <Route path="/learn/:courseId" element={<LearningPlayerPage />} />
              <Route path="/instructors" element={<InstructorsPage />} />
              <Route path="/instructors/:instructorId" element={<InstructorProfilePage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/dashboard" element={<StudentRoute title="Overview"><DashboardPage /></StudentRoute>} />
              <Route path="/my-courses" element={<StudentRoute title="My courses"><MyCoursesPage /></StudentRoute>} />
              <Route path="/bookmarks" element={<StudentRoute title="Bookmarks"><MyCoursesPage bookmarksOnly /></StudentRoute>} />
              <Route path="/learning-paths" element={<StudentRoute title="Learning path"><LearningPathsPage /></StudentRoute>} />
              <Route path="/assignments" element={<StudentRoute title="Assignments"><AssignmentsPage /></StudentRoute>} />
              <Route path="/quizzes" element={<StudentRoute title="Quizzes"><QuizzesPage /></StudentRoute>} />
              <Route path="/certificates" element={<StudentRoute title="Certificates"><CertificatesPage /></StudentRoute>} />
              <Route path="/achievements" element={<StudentRoute title="Achievements"><AchievementsPage /></StudentRoute>} />
              <Route path="/settings" element={<StudentRoute title="Settings"><SettingsPage /></StudentRoute>} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </ThemeFrame>
      </AppProvider>
    </BrowserRouter>
  );
}

function StudentRoute({ children, title }: { children: ReactNode; title: string }) {
  return <DashboardLayout title={title}>{children}</DashboardLayout>;
}
