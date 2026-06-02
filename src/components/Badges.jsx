import React from 'react';

const statusConfig = {
  Collected: { bg: '#dcfce7', color: '#16a34a', dot: '#16a34a' },
  Progressing: { bg: '#fef3c7', color: '#d97706', dot: '#f59e0b' },
};

const typeConfig = {
  'Ad-hoc': { bg: '#dbeafe', color: '#1d4ed8' },
  'Instalment': { bg: '#ccfbf1', color: '#0d9488' },
  'Renewal': { bg: '#ffedd5', color: '#c2410c' },
};

export function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { bg: '#f1f5f9', color: '#475569', dot: '#94a3b8' };
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '3px 10px',
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 500,
      background: cfg.bg,
      color: cfg.color,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot, display: 'inline-block' }} />
      {status}
    </span>
  );
}

export function TypeBadge({ type }) {
  const cfg = typeConfig[type] || { bg: '#f1f5f9', color: '#475569' };
  return (
    <span style={{
      display: 'inline-block',
      padding: '3px 10px',
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 500,
      background: cfg.bg,
      color: cfg.color,
    }}>
      {type}
    </span>
  );
}
