import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import AuthLayout from "./features/authentication/AuthLayout";
import Airtime from "./features/dashboard/quickaccess/Airtime";

import Dashboard from "./pages/Dashboard";
import Gift from "./pages/Gift";
import More from "./pages/More";
import Services from "./pages/Services";
import Transactions from "./pages/Transactions";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./pages/AppLayout";
import ServicesLayout from "./pages/servicesLayout";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/auth?mode=sign-in" replace />}
          />

          <Route path="auth" element={<AuthLayout />} />
          <Route element={<AppLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="gift" element={<Gift />} />
            <Route path="more" element={<More />} />
            <Route path="services">
              <Route index element={<Services />} />

              <Route path="airtime" element={<Airtime />} />
            </Route>
            <Route path="transactions" element={<Transactions />} />
          </Route>

          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

{
  /* <Route path="internet" element={<Internet />} />
              <Route path="electricty" element={<Electricty />} />
              <Route path="cableTv" element={<CableTv />} />
              <Route path="voucher" element={<Voucher />} /> */
}

export default App;
