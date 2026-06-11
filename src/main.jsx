import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from "react-redux";
import { store } from "./store.js";
import App from './App.jsx'
import './index.css'

store.subscribe(() => {
  localStorage.setItem('expenses', JSON.stringify(store.getState().expenses.expenses))
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
