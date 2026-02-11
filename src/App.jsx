import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import DashboardLayout from "./layouts/DashboardLayout";

// Lazy-loaded pages
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Users = lazy(() => import("./pages/Users"));
const Revenue = lazy(() => import("./pages/Revenue"));
const Subscriptions = lazy(() => import("./pages/Subscriptions"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p className="p-6">Loading page...</p>}>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/revenue" element={<Revenue />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;

