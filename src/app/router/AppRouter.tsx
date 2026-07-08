import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "../../components/layout/AppShell";
import { AppLoading } from "../../components/ui/AppLoading";

const HomePage = lazy(() => import("../../features/home/HomePage").then((module) => ({ default: module.HomePage })));
const LabPage = lazy(() => import("../../features/structural-lab/LabPage").then((module) => ({ default: module.LabPage })));
const LessonPage = lazy(() => import("../../features/lessons/LessonPage").then((module) => ({ default: module.LessonPage })));
const BeamCalculatorPage = lazy(() =>
  import("../../features/calculator/BeamCalculatorPage").then((module) => ({ default: module.BeamCalculatorPage })),
);

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route
          index
          element={
            <Suspense fallback={<AppLoading />}>
              <HomePage />
            </Suspense>
          }
        />
        <Route
          path="/lab"
          element={
            <Suspense fallback={<AppLoading label="Đang dựng phòng thí nghiệm 3D..." />}>
              <LabPage />
            </Suspense>
          }
        />
        <Route
          path="/calculator"
          element={
            <Suspense fallback={<AppLoading label="Đang tải calculator..." />}>
              <BeamCalculatorPage />
            </Suspense>
          }
        />
        <Route
          path="/lesson/:lessonId"
          element={
            <Suspense fallback={<AppLoading label="Đang mở bài học..." />}>
              <LessonPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
