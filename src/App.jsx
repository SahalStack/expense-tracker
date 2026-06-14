import { BrowserRouter, Routes, Route } from "react-router-dom"
import { lazy, Suspense } from "react";
import { Toaster } from "react-hot-toast";
import Layout from "./ui/Layout";
import Loader from "./components/Loader";
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Expenses = lazy(() => import("./pages/Expenses"));
const AddExpenses = lazy(() => import("./pages/AddExpenses"));

function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-expenses" element={<AddExpenses />} />
            <Route path="/expenses" element={<Expenses />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;