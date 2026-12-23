import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { BankProvider } from './context/BankContext'
import { ToastProvider } from './context/ToastContext'
import { LanguageProvider, useLang } from './i18n'
import { PublicLayout } from './components/public/PublicLayout'
import { AppLayout, RequireAuth } from './components/app/AppLayout'
import Home from './pages/public/Home'
import ProductPage from './pages/public/ProductPage'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Dashboard from './pages/app/Dashboard'
import Accounts from './pages/app/Accounts'
import AccountDetail from './pages/app/AccountDetail'
import Transactions from './pages/app/Transactions'
import Transfers from './pages/app/Transfers'
import Settings from './pages/app/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ToastProvider>
          <BankProvider>
            <AppRoutes />
          </BankProvider>
        </ToastProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}

/** Keyed by language so every page re-renders with the new strings. */
function AppRoutes() {
  const { lang } = useLang()
  return (
    <Routes key={lang}>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="products/:slug" element={<ProductPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="login" element={<Login />} />
      <Route
        path="app"
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="accounts" element={<Accounts />} />
        <Route path="accounts/:id" element={<AccountDetail />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="transfers" element={<Transfers />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
