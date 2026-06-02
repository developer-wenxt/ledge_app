import React from 'react';
import { LayoutList, FilePlus, BarChart2 } from 'lucide-react';

const navStyle = {
  height: '52px',
  background: '#fff',
  borderBottom: '1px solid #e2e8f0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 24px',
  position: 'sticky',
  top: 0,
  zIndex: 100,
};

const logoStyle = {
  width: 34,
  height: 34,
  background: '#0f1f3d',
  borderRadius: 8,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  fontWeight: 700,
  fontSize: 16,
};

const navLinksStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
};

const navBtnBase = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '6px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer',
  border: 'none',
  fontFamily: 'Sora, sans-serif',
  transition: 'all 0.15s',
};

const avatarStyle = {
  width: 34,
  height: 34,
  borderRadius: '50%',
  background: '#0f1f3d',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 13,
  fontWeight: 600,
};

export default function Navbar({ page, setPage, setEditEntry }) {
  const links = [
    { id: 'entries', label: 'Entries', icon: LayoutList },
    { id: 'new-entry', label: 'New Entry', icon: FilePlus, onClick: () => setEditEntry(null) },
    { id: 'reports', label: 'Reports', icon: BarChart2 },
  ];

  return (
    <nav style={navStyle}>
      <div style={logoStyle}>L</div>
      <div style={navLinksStyle}>
        {links.map(({ id, label, icon: Icon, onClick }) => {
          const active = page === id;
          return (
            <button
              key={id}
              onClick={() => {
                if (onClick) onClick();
                setPage(id);
              }}
              style={{
                ...navBtnBase,
                background: active ? '#f1f5f9' : 'transparent',
                color: active ? '#0f172a' : '#64748b',
              }}
            >
              <Icon size={15} />
              {label}
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>ADMIN</span>
        <div style={avatarStyle}>AD</div>
      </div>
    </nav>
  );
}
