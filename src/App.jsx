import React from 'react';
import { InvoiceProvider } from './context/InvoiceContext';
import { Header } from './components/Header';
import { DashboardStats } from './components/DashboardStats';
import { InvoiceList } from './components/InvoiceList';
import { InvoiceModal } from './components/InvoiceModal';
import { InvoicePreview } from './components/InvoicePreview';
import { ClientModal } from './components/ClientModal';
import { CompanyProfileModal } from './components/CompanyProfileModal';
import { Toast } from './components/Toast';

export function AppContent() {
  return (
    <div className="app-container">
      {/* Top Header & Brand Bar */}
      <Header />

      {/* Financial KPI Dashboard Cards */}
      <DashboardStats />

      {/* Invoice Search, Filtering & Data Table */}
      <InvoiceList />

      {/* Modals & Overlay Drawers */}
      <InvoiceModal />
      <InvoicePreview />
      <ClientModal />
      <CompanyProfileModal />

      {/* Floating Toast Notification */}
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <InvoiceProvider>
      <AppContent />
    </InvoiceProvider>
  );
}
