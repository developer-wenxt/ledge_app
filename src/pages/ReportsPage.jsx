import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts';
import { entries } from '../data/mockData';
import { monthlyData } from '../data/mockData';

const COLORS = { 'Ad-hoc': '#3b82f6', 'Instalment': '#14b8a6', 'Renewal': '#f59e0b' };

const fmt = (n) => `KES ${n.toLocaleString('en-KE', { minimumFractionDigits: 2 })}`;
const fmtK = (n) => n >= 1000 ? `${(n / 1000).toFixed(0)}K` : n;

function StatCard({ label, amount, color, dark }) {
  return (
    <div style={{
      background: dark ? 'linear-gradient(135deg, #0f1f3d 0%, #1e3461 100%)' : '#fff',
      borderRadius: 14,
      padding: '20px 24px',
      boxShadow: '0 1px 6px rgba(0,0,0,0.07)',
      minWidth: 0,
    }}>
      {label && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6,
        }}>
          {color && <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />}
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', color: dark ? '#94a3b8' : '#64748b', textTransform: 'uppercase' }}>{label}</span>
        </div>
      )}
      {dark && <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 6 }}>GRAND TOTAL</div>}
      <div style={{ fontSize: dark ? 22 : 18, fontWeight: 700, color: dark ? '#fff' : '#0f172a', fontFamily: 'JetBrains Mono, monospace' }}>{amount}</div>
    </div>
  );
}

export default function ReportsPage() {
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [showDropdown, setShowDropdown] = useState(false);

  const filtered = statusFilter === 'All Statuses' ? entries : entries.filter(e => e.status === statusFilter);

  const byType = ['Ad-hoc', 'Instalment', 'Renewal'].map(type => ({
    type,
    total: filtered.filter(e => e.type === type).reduce((s, e) => s + e.amount, 0),
  }));

  const grand = byType.reduce((s, t) => s + t.total, 0);

  const pieData = byType.map(t => ({ name: t.type, value: t.total }));

  const barData = byType.map(t => ({ name: t.type, Amount: t.total }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 14px', fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
          {payload.map(p => (
            <div key={p.name} style={{ color: p.color }}>
              {p.name}: KES {p.value?.toLocaleString()}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 4 }}>REPORTS</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a' }}>Collections by type</h1>
        </div>
        {/* Status filter */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 16px', borderRadius: 10,
              border: '1px solid #e2e8f0', background: '#fff',
              color: '#334155', fontWeight: 500, fontSize: 13,
              cursor: 'pointer', fontFamily: 'Sora, sans-serif',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}
          >
            {statusFilter} <ChevronDown size={14} />
          </button>
          {showDropdown && (
            <div style={{
              position: 'absolute', right: 0, top: '110%',
              background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0',
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)', minWidth: 160, zIndex: 50,
              overflow: 'hidden',
            }}>
              {['All Statuses', 'Collected', 'Progressing'].map(s => (
                <button
                  key={s}
                  onClick={() => { setStatusFilter(s); setShowDropdown(false); }}
                  style={{
                    width: '100%', padding: '10px 16px',
                    textAlign: 'left', fontSize: 13,
                    background: statusFilter === s ? '#f8fafc' : '#fff',
                    color: '#334155', cursor: 'pointer',
                    fontFamily: 'Sora, sans-serif', border: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                  onMouseLeave={e => e.currentTarget.style.background = statusFilter === s ? '#f8fafc' : '#fff'}
                >
                  {s}
                  {statusFilter === s && <Check size={13} style={{ color: '#3b82f6' }} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
        <StatCard dark amount={fmt(grand)} />
        {byType.map(t => (
          <StatCard key={t.type} label={t.type} color={COLORS[t.type]} amount={fmt(t.total)} />
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Bar chart */}
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', padding: '24px' }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Total collected by type</div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 20 }}>Sum of local-currency amounts</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barSize={52}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: 12 }} />
              <YAxis tickFormatter={fmtK} axisLine={false} tickLine={false} style={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="Amount" radius={[6, 6, 0, 0]}>
                {barData.map((b, i) => (
                  <Cell key={i} fill={COLORS[b.name]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut chart */}
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', padding: '24px' }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Share of total</div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 20 }}>Distribution by entry type</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={2}>
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `KES ${v.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
              {byType.map(t => (
                <div key={t.type} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[t.type], display: 'inline-block' }} />
                  <span style={{ fontSize: 12, color: '#64748b' }}>{t.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Line chart */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', padding: '24px' }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Monthly trend</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 20 }}>Collections over time, grouped by type</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthlyData}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} style={{ fontSize: 12 }} />
            <YAxis tickFormatter={fmtK} axisLine={false} tickLine={false} style={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} style={{ fontSize: 12 }} />
            {['Ad-hoc', 'Instalment', 'Renewal'].map(type => (
              <Line
                key={type}
                type="monotone"
                dataKey={type}
                stroke={COLORS[type]}
                strokeWidth={2.5}
                dot={{ r: 4, fill: COLORS[type] }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
