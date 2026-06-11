import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Toaster } from "react-hot-toast";
import Layout from "./ui/Layout";
import Dashboard from "./pages/Dashboard"
import AddExpenses from "./pages/AddExpenses"
import Expenses from "./pages/Expenses"

function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Dashboard />}></Route>
          <Route path='/add-expenses' element={<AddExpenses />}></Route>
          <Route path='/expenses' element={<Expenses />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;