import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import RoleSelection from './pages/role-selection';
import AIInsightsPanel from './pages/ai-insights-panel';
import StudentDashboard from './pages/student-dashboard';
import CourseManagementView from './pages/course-management-view';
import StudentDetailView from './pages/student-detail-view';
import TeacherDashboard from './pages/teacher-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<RoleSelection />} />
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/ai-insights-panel" element={<AIInsightsPanel />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/course-management-view" element={<CourseManagementView />} />
        <Route path="/student-detail-view" element={<StudentDetailView />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
