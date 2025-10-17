import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';

import { GroupPage, LoginPage, MyRubricPage, NotFoundPage, QuestionPage } from '@/routes/AppRoutes';
import OptionsPage from './pages/Options';
import ReportPage from './pages/Reports';



export function App() {
  return (
    <Suspense
      fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}
    >
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/groups" element={<GroupPage />} />
            <Route path="/groups/rubrics" element={<MyRubricPage />} />
            <Route path="/questions/:groupId" element={<QuestionPage />} />
            <Route path="/options/:quesId" element={<OptionsPage />} />
             <Route path="/Evaluation" element={<MyRubricPage />} />
             <Route path="/groups/Reports" element={<ReportPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
