import React, { useState } from 'react';
import Navbar from './components/Navbar';
import EntriesPage from './pages/EntriesPage';
import NewEntryPage from './pages/NewEntryPage';
import ReportsPage from './pages/ReportsPage';

export default function App() {
  const [page, setPage] = useState('entries');
  const [editEntry, setEditEntry] = useState(null);

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      <Navbar page={page} setPage={setPage} setEditEntry={setEditEntry} />
      <main>
        {page === 'entries' && (
          <EntriesPage setPage={setPage} setEditEntry={setEditEntry} />
        )}
        {page === 'new-entry' && (
          <NewEntryPage setPage={setPage} editEntry={editEntry} setEditEntry={setEditEntry} />
        )}
        {page === 'reports' && (
          <ReportsPage />
        )}
      </main>
    </div>
  );
}
