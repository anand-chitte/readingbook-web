import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";

// Layout and Auth
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { checkAuthStatus } from "./features/auth/authSlice";

// Pages
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import DivisionPage from "./pages/DivisionPage";
import AreaPage from "./pages/AreaPage";
import ZonePage from "./pages/ZonePage";
import ConsumerPage from "./pages/ConsumerPage";
import MeterPage from "./pages/MeterPage";
import ReadingPage from "./pages/ReadingPage";
import ReportsPage from "./pages/ReportsPage";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuthStatus());
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Routes will render inside the Layout component */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        {/* 'index' makes this the default route for '/' */}
        <Route index element={<DashboardPage />} />
        <Route path="division" element={<DivisionPage />} />
        <Route path="area" element={<AreaPage />} />
        <Route path="zone" element={<ZonePage />} />
        <Route path="consumer" element={<ConsumerPage />} />
        <Route path="meter" element={<MeterPage />} />
        <Route path="reading" element={<ReadingPage />} />
        <Route path="reports" element={<ReportsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
