import { HashRouter, Route, Routes } from 'react-router-dom'
import { LoansProvider } from './context/LoansContext'
import { ToastProvider } from './context/ToastContext'
import { AppBar } from './components/AppBar'
import { Dashboard } from './pages/Dashboard'
import { CreateLoan } from './pages/CreateLoan'
import { LoanList } from './pages/LoanList'
import { LoanDetail } from './pages/LoanDetail'

export default function App() {
  return (
    <LoansProvider>
      <ToastProvider>
        <HashRouter>
          <AppBar />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tao-khoan-vay" element={<CreateLoan />} />
              <Route path="/danh-sach" element={<LoanList />} />
              <Route path="/chi-tiet/:id" element={<LoanDetail />} />
            </Routes>
          </main>
        </HashRouter>
      </ToastProvider>
    </LoansProvider>
  )
}
