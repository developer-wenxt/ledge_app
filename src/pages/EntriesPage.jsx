import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Pencil, ChevronDown } from 'lucide-react';
// import { entries as initialEntries } from '../data/mockData';
import { StatusBadge, TypeBadge } from '../components/Badges';

const fmt = (n) => `KES ${n.toLocaleString('en-KE', { minimumFractionDigits: 2 })}`;

export default function EntriesPage({ setPage, setEditEntry }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All types');
  const [statusFilter, setStatusFilter] = useState('All statuses');

  useEffect(() => {
    const fetchEntries = async () => {
      setLoading(true);
      try {
        const filters = {};
        if (statusFilter !== 'All statuses') {
          filters.mpesaStatus = statusFilter === 'Progressing' ? 'COLLECTION_PENDING' : 'COLLECTED';
        }
        if (typeFilter !== 'All types') {
          const typeMap = {
            'Ad-hoc': 'ADHOC',
            'Instalment': 'INSTALMENT',
            'Renewal': 'RENEWAL'
          };
          filters.mpRefType = typeMap[typeFilter];
        }

        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/mpesa-status/search`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            filters,
            page: 0,
            size: 100
          }),
        });
        const data = await response.json();
        const mappedEntries = (data.content || []).map(item => ({
          id: item.mpesaSysId,
          account: item.mpMainAcntCode || 'N/A',
          subAccount: item.mpSubAcntCode || 'N/A',
          division: item.mpPolDivnCode || 'N/A',
          dept: item.mpPolDeptCode || 'N/A',
          type: item.mpRefType === 'ADHOC' ? 'Ad-hoc' : (item.mpRefType === 'INSTALMENT' ? 'Instalment' : 'Renewal'),
          customerRef: item.mpRefNo || 'N/A',
          narration: item.mpReceiptNarr || 'N/A',
          amount: item.mpNetPremium || 0,
          created: item.mpCrDt ? new Date(item.mpCrDt).toLocaleDateString() : 'N/A',
          createdBy: item.mpUpdUid || 'N/A',
          email: item.mpCustEmail || '',
          phone: item.mpCustNum || '',
          remarks: item.mpRemarks || '',
          status: item.mpesaStatus === 'COLLECTION_PENDING' ? 'Progressing' : 'Collected',
          _raw: item
        }));
        setEntries(mappedEntries);
      } catch (error) {
        console.error('Error fetching entries:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, [typeFilter, statusFilter]);

  const filtered = useMemo(() => {
    return entries.filter(e => {
      const matchSearch = !search ||
        e.account.includes(search) ||
        e.customerRef.toLowerCase().includes(search.toLowerCase()) ||
        e.division.toLowerCase().includes(search.toLowerCase()) ||
        e.createdBy.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'All types' || e.type === typeFilter;
      const matchStatus = statusFilter === 'All statuses' || e.status === statusFilter;
      return matchSearch && matchType && matchStatus;
    });
  }, [entries, search, typeFilter, statusFilter]);

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Header card */}
      <div style={{
        background: 'linear-gradient(135deg, #0f1f3d 0%, #1e3461 100%)',
        borderRadius: 16,
        padding: '32px 36px',
        marginBottom: 24,
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* decorative circles */}
        <div style={{ position: 'absolute', right: -40, top: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 60, bottom: -60, width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />
        <div style={{ fontSize: 11, letterSpacing: '0.12em', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 8 }}>LEDGER</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 4 }}>List of entries</h1>
            <p style={{ color: '#94a3b8', fontSize: 13 }}>
              {loading ? 'Loading entries...' : `${filtered.length} of ${entries.length} entries shown`}
            </p>
          </div>
          <button
            onClick={() => { setEditEntry(null); setPage('new-entry'); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: '#fff', color: '#0f1f3d',
              border: 'none', borderRadius: 10, padding: '9px 18px',
              fontWeight: 600, fontSize: 13, cursor: 'pointer',
              fontFamily: 'Sora, sans-serif',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              transition: 'transform 0.1s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <Plus size={15} /> New entry
          </button>
        </div>
      </div>

      {/* Table card */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
        {/* Filters */}
        <div style={{ padding: '16px 20px', display: 'flex', gap: 12, borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search account, customer ref, bank, user..."
              style={{
                width: '100%', padding: '9px 12px 9px 36px',
                border: '1px solid #e2e8f0', borderRadius: 10,
                fontSize: 13, color: '#334155', outline: 'none',
                fontFamily: 'Sora, sans-serif',
              }}
            />
          </div>
          <div style={{ position: 'relative' }}>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              style={{
                appearance: 'none', padding: '9px 36px 9px 14px',
                border: '1px solid #e2e8f0', borderRadius: 10,
                fontSize: 13, color: '#334155', outline: 'none',
                fontFamily: 'Sora, sans-serif', background: '#fff', cursor: 'pointer',
              }}
            >
              <option>All statuses</option>
              <option>Progressing</option>
              <option>Collected</option>
            </select>
            <ChevronDown size={14} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
          </div>

          <div style={{ position: 'relative' }}>
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
              style={{
                appearance: 'none', padding: '9px 36px 9px 14px',
                border: '1px solid #e2e8f0', borderRadius: 10,
                fontSize: 13, color: '#334155', outline: 'none',
                fontFamily: 'Sora, sans-serif', background: '#fff', cursor: 'pointer',
              }}
            >
              <option>All types</option>
              <option>Ad-hoc</option>
              <option>Instalment</option>
              <option>Renewal</option>
            </select>
            <ChevronDown size={14} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
          </div>
        </div>

        {/* Table */}
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
              {['ACCOUNT', 'DIVISION / DEPT', 'TYPE', 'CUSTOMER REF', 'AMOUNT', 'CREATED', 'STATUS', 'ACTIONS'].map(h => (
                <th key={h} style={{
                  padding: '10px 16px', textAlign: 'left',
                  fontSize: 11, fontWeight: 600, color: '#94a3b8',
                  letterSpacing: '0.06em', whiteSpace: 'nowrap',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
                  Loading ledger entries...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
                  No entries found
                </td>
              </tr>
            ) : (
              filtered.map((entry, i) => (
                <tr
                  key={entry.id}
                  style={{
                    borderBottom: i < filtered.length - 1 ? '1px solid #f8fafc' : 'none',
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: '#0f172a' }}>{entry.account}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8', fontFamily: 'JetBrains Mono, monospace' }}>{entry.subAccount}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{entry.division}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>{entry.dept}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}><TypeBadge type={entry.type} /></td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: '#334155', fontFamily: 'JetBrains Mono, monospace' }}>{entry.customerRef}</td>
                  <td style={{ padding: '14px 16px', fontSize: 13, fontWeight: 600, color: '#0f172a', whiteSpace: 'nowrap' }}>{fmt(entry.amount)}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontSize: 13, color: '#334155' }}>{entry.created}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>{entry.createdBy}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}><StatusBadge status={entry.status} /></td>
                  <td style={{ padding: '14px 16px' }}>
                    <button
                      onClick={() => { setEditEntry(entry); setPage('new-entry'); }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 5,
                        padding: '5px 12px', borderRadius: 7,
                        border: '1px solid #e2e8f0', background: '#fff',
                        color: '#475569', fontSize: 12, fontWeight: 500,
                        cursor: 'pointer', fontFamily: 'Sora, sans-serif',
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                    >
                      <Pencil size={12} /> Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
