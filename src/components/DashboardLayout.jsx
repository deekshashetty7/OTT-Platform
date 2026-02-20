import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { SearchProvider, useSearch } from '../context/SearchContext';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function LayoutInner() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const search = useSearch();

  return (
    <div className="min-h-screen">
      <Sidebar isOpen={sidebarOpen} />
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        />
      )}
      <div className="lg:pl-64">
        <Navbar
          onMenuClick={() => setSidebarOpen((o) => !o)}
          searchQuery={search.searchQuery}
          onSearchQueryChange={search.setSearchQuery}
          onSearchSubmit={search.handleSearchSubmit}
          searchLoading={search.searchLoading}
        />
        <main className="px-4 pb-12 pt-4 md:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  return (
    <SearchProvider>
      <LayoutInner />
    </SearchProvider>
  );
}
