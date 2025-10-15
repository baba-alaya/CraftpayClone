import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "./features/authentication/AuthLayout";
import Dashboard from "./pages/Dashboard";
import Gift from "./pages/Gift";
import More from "./pages/More";
import Services from "./pages/Services";
import Transactions from "./pages/Transactions";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./pages/AppLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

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
            <Route path="services" element={<Services />} />
            <Route path="transactions" element={<Transactions />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
