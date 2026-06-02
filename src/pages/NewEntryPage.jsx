import React, { useState, useEffect } from 'react';
import { Settings2, FileText, X } from 'lucide-react';
import { divisions, departments, entryTypes } from '../data/mockData';

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  border: '1px solid #e2e8f0',
  borderRadius: 10,
  fontSize: 13,
  fontFamily: 'Sora, sans-serif',
  color: '#0f172a',
  outline: 'none',
  transition: 'border-color 0.15s',
  background: '#fff',
};

const labelStyle = {
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.08em',
  color: '#64748b',
  textTransform: 'uppercase',
  marginBottom: 5,
  display: 'block',
};

const fieldWrap = { display: 'flex', flexDirection: 'column' };

function Field({ label, required, children }) {
  return (
    <div style={fieldWrap}>
      <label style={labelStyle}>{label}{required && <span style={{ color: '#ef4444' }}> *</span>}</label>
      {children}
    </div>
  );
}

export default function NewEntryPage({ setPage, editEntry, setEditEntry }) {
  const isEdit = !!editEntry;
  const [type, setType] = useState(editEntry?.type || 'Ad-hoc');
  const [division, setDivision] = useState(editEntry?.division || 'HQ');
  const [dept, setDept] = useState(editEntry?.dept || 'Finance');
  const [mainAccount, setMainAccount] = useState(editEntry?.account || '41000');
  const [subAccount, setSubAccount] = useState(editEntry?.subAccount || 'S-101');
  const [narration, setNarration] = useState(editEntry?.narration || '');
  const [amount, setAmount] = useState(editEntry?.amount?.toString() || '');
  const [phone, setPhone] = useState(editEntry?.phone?.toString() || '');
  const [email, setEmail] = useState(editEntry?.email || '');
  const [remarks, setRemarks] = useState(editEntry?.remarks || '');
  const [loading, setLoading] = useState(false);

  const depts = departments[division] || ['Finance'];

  const now = new Date();
  const createdTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) +
    ' • ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  const handleCancel = () => {
    setEditEntry(null);
    setPage('entries');
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      let payload = {
        mpPolDivnCode: division,
        mpPolDeptCode: dept,
        mpMainAcntCode: mainAccount,
        mpSubAcntCode: subAccount,
        mpReceiptNarr: narration,
        mpCompanyId: "100020",
        mpCustNumCode: "+254",
        mpCustNum: parseInt(phone.replace(/\D/g, ''), 10) || 0,
        mpCustEmail: email,
        mpNetPremium: parseFloat(amount) || 0,
        mpRemarks: remarks,
        mpRefType: type === 'Ad-hoc' ? 'ADHOC' : (type === 'Instalment' ? 'INSTALMENT' : 'RENEWAL'),
        mpUpdUid: 'Admin',
        mpCrUid: 'Admin'
      };

      if (isEdit && editEntry._raw) {
        payload = { ...editEntry._raw, ...payload };
      }

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/mpesa-status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to save entry');
      }

      setEditEntry(null);
      setPage('entries');
    } catch (error) {
      console.error('Error saving entry:', error);
      alert('Failed to save entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const typeColors = {
    'Ad-hoc': '#3b82f6',
    'Instalment': '#14b8a6',
    'Renewal': '#f97316',
  };

  return (
    <div style={{ padding: '32px 40px', maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #0f1f3d 0%, #1e3461 100%)',
        borderRadius: 16,
        padding: '28px 36px',
        marginBottom: 24,
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: -30, top: -30, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Settings2 size={13} style={{ color: '#94a3b8' }} />
              <span style={{ fontSize: 11, letterSpacing: '0.1em', color: '#94a3b8', textTransform: 'uppercase' }}>
                {isEdit ? 'EDIT ENTRY' : 'CREATE A ENTRY'}
              </span>
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: '#fff' }}>On Account Receipt</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#94a3b8', fontSize: 13, fontWeight: 500 }}>TYPE :</span>
            <span style={{
              color: '#fff', fontSize: 15, fontWeight: 700,
              background: 'rgba(255,255,255,0.12)',
              padding: '4px 14px', borderRadius: 8,
            }}>{type}</span>
          </div>
        </div>
      </div>

      {/* Type selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {entryTypes.map(t => (
          <button
            key={t}
            onClick={() => setType(t)}
            style={{
              padding: '7px 18px',
              borderRadius: 8,
              border: `2px solid ${type === t ? typeColors[t] : '#e2e8f0'}`,
              background: type === t ? `${typeColors[t]}15` : '#fff',
              color: type === t ? typeColors[t] : '#64748b',
              fontWeight: 600, fontSize: 13,
              cursor: 'pointer',
              fontFamily: 'Sora, sans-serif',
              transition: 'all 0.15s',
            }}
          >{t}</button>
        ))}
      </div>

      {/* Form card */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', padding: 28, marginBottom: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 20 }}>
          <Field label="Division" required>
            <select
              value={division}
              onChange={e => { setDivision(e.target.value); setDept(departments[e.target.value]?.[0] || ''); }}
              style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
            >
              {divisions.map(d => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Department" required>
            <select
              value={dept}
              onChange={e => setDept(e.target.value)}
              style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
            >
              {depts.map(d => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Main Account" required>
            <input
              value={mainAccount}
              onChange={e => setMainAccount(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            />
          </Field>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 20 }}>
          <Field label="Sub Account" required>
            <input
              value={subAccount}
              onChange={e => setSubAccount(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            />
          </Field>
          <Field label="Receipt Narration">
            <input
              value={narration}
              onChange={e => setNarration(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            />
          </Field>
          <Field label="Amount">
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
                fontSize: 12, fontWeight: 600, color: '#94a3b8',
              }}>KES</span>
              <input
                value={amount}
                onChange={e => setAmount(e.target.value)}
                style={{ ...inputStyle, paddingLeft: 46 }}
                onFocus={e => e.target.style.borderColor = '#3b82f6'}
                onBlur={e => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>
          </Field>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <Field label="Phone Number">
            <input
              value={phone}
              onChange={e => setPhone(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            />
          </Field>
          <Field label="Email">
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            />
          </Field>
        </div>
      </div>

      {/* Remarks + Meta */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 20, marginBottom: 28 }}>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', padding: 24 }}>
          <label style={labelStyle}>Remarks</label>
          <textarea
            value={remarks}
            onChange={e => setRemarks(e.target.value)}
            placeholder="Any notes about this entry..."
            rows={4}
            style={{
              ...inputStyle,
              resize: 'none',
              height: 100,
            }}
            onFocus={e => e.target.style.borderColor = '#3b82f6'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 220 }}>
          <div style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', padding: '16px 20px' }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>CREATED BY</div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Admin</div>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', padding: '16px 20px' }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>CREATED TIME</div>
            <div style={{ fontWeight: 500, fontSize: 13, color: '#334155' }}>{createdTime}</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
        <button
          onClick={handleCancel}
          style={{
            padding: '10px 24px', borderRadius: 10,
            border: '1px solid #e2e8f0', background: '#fff',
            color: '#475569', fontWeight: 500, fontSize: 14,
            cursor: 'pointer', fontFamily: 'Sora, sans-serif',
          }}
        >Cancel</button>
        <button
          onClick={handleSubmit}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 24px', borderRadius: 10,
            background: '#0f1f3d', color: '#fff',
            fontWeight: 600, fontSize: 14,
            cursor: 'pointer', fontFamily: 'Sora, sans-serif',
            boxShadow: '0 2px 8px rgba(15,31,61,0.3)',
            transition: 'transform 0.1s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <FileText size={15} />
          {loading ? 'Saving...' : (isEdit ? 'Update Entry' : 'Create Entry')}
        </button>
      </div>
    </div>
  );
}
