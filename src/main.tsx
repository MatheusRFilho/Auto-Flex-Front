import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/Layout/AppLayout'
import ProductsPage from './pages/Products/ProductsPage'
import RawMaterialsPage from './pages/RawMaterials/RawMaterialsPage'
import ProductionPage from './pages/Production/ProductionPage'
import { store } from './store'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/raw-materials" element={<RawMaterialsPage />} />
            <Route path="/production" element={<ProductionPage />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
