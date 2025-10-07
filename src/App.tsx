import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';

import StoreLayout from './components/store/StoreLayout';
import StoreOrders from './components/store/StoreOrders';
import StoreStatus from './components/store/StoreStatus';
import StoreHistory from './components/store/StoreHistory';

import AdminLayout from './components/admin/AdminLayout';
import AdminOrders from './components/admin/AdminOrders';
import AdminAssign from './components/admin/AdminAssign';
import AdminDrivers from './components/admin/AdminDrivers';
import AdminMap from './components/admin/AdminMap';
import AdminReports from './components/admin/AdminReports';

import DriverLayout from './components/driver/DriverLayout';
import DriverTasks from './components/driver/DriverTasks';
import DriverMap from './components/driver/DriverMap';

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: string[] }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Уншиж байна...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/store"
        element={
          <ProtectedRoute allowedRoles={['store']}>
            <StoreLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/store/orders" replace />} />
        <Route path="orders" element={<StoreOrders />} />
        <Route path="status" element={<StoreStatus />} />
        <Route path="history" element={<StoreHistory />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/orders" replace />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="assign" element={<AdminAssign />} />
        <Route path="drivers" element={<AdminDrivers />} />
        <Route path="map" element={<AdminMap />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>

      <Route
        path="/driver"
        element={
          <ProtectedRoute allowedRoles={['driver']}>
            <DriverLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/driver/tasks" replace />} />
        <Route path="tasks" element={<DriverTasks />} />
        <Route path="map" element={<DriverMap />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
