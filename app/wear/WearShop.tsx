'use client'
import { useState } from 'react'
import { orderWear } from './actions'
import { WEAR, SIZES, FITS, Wear } from './products'

function Item({ p }: { p: Wear }) {
  const [img, setImg] = useState(0)
  const [colour, setColour] = useState(p.colours[0])
  const [fit, setFit] = useState(FITS[0])
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null)
  const chip = (on: boolean): React.CSSProperties => ({ padding: '8px 14px', borderRadius: 999, border: '1.5px solid ' + (on ? '#2E4BC6' : '#d8d6e8'), background: on ? '#2E4BC6' : '#fff', color: on ? '#fff' : '#1E1647', fontWeight: 700, fontSize: 14, cursor: 'pointer' })
  async function go() {
    setBusy(true); setMsg(null)
    const r = await orderWear({ id: p.id, colour, fit, size, qty, phone, address })
    setMsg({ ok: r.ok, t: r.message }); setBusy(false)
  }
  return (
    <div className="panel" style={{ padding: 16, marginBottom: 18 }}>
      {p.images.length > 0 ? (
        <>
          <img src={p.images[img]} alt={p.name} style={{ width: '100%', maxHeight: 420, objectFit: 'contain', borderRadius: 12, background: '#eef0f6' }} />
          <div style={{ display: 'flex', gap: 8, marginTop: 8, overflowX: 'auto' }}>
            {p.images.map((s, i) => <img key={s} src={s} alt="" onClick={() => setImg(i)} style={{ width: 56, height: 70, objectFit: 'cover', borderRadius: 8, border: i === img ? '2px solid #2E4BC6' : '2px solid transparent', cursor: 'pointer' }} />)}
          </div>
        </>
      ) : <div style={{ height: 160, borderRadius: 12, background: '#eef0f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b6790', fontWeight: 600 }}>Photos coming soon</div>}
      {colour !== 'Royal Blue' && p.images.length > 0 && <p className="meta" style={{ marginTop: 6 }}>Photos show Royal Blue. {colour} has the same crest and print.</p>}
      <h3 style={{ margin: '14px 0 2px' }}>{p.name}</h3>
      <div style={{ fontSize: 26, fontWeight: 800 }}>R{p.price} <span style={{ fontSize: 14, color: '#16803c', fontWeight: 700 }}>delivery included</span></div>
      <p className="meta" style={{ marginTop: 4 }}>{p.note}</p>
      <div className="meta" style={{ marginTop: 10 }}>Colour</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{p.colours.map(c => <button key={c} type="button" style={chip(c === colour)} onClick={() => setColour(c)}>{c}</button>)}</div>
      <div className="meta" style={{ marginTop: 10 }}>Fit</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{FITS.map(c => <button key={c} type="button" style={chip(c === fit)} onClick={() => setFit(c)}>{c}</button>)}</div>
      <div className="meta" style={{ marginTop: 10 }}>Size</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{SIZES.map(c => <button key={c} type="button" style={chip(c === size)} onClick={() => setSize(c)}>{c}</button>)}</div>
      <div className="meta" style={{ marginTop: 10 }}>How many</div>
      <input type="number" min={1} max={10} value={qty} onChange={e => setQty(Number(e.target.value))} style={{ width: 90 }} />
      <input placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', marginTop: 10 }} />
      <textarea placeholder="Full delivery address" value={address} onChange={e => setAddress(e.target.value)} rows={3} style={{ width: '100%', marginTop: 10 }} />
      <button className="btn btn-primary" style={{ width: '100%', marginTop: 12 }} disabled={busy} onClick={go}>{busy ? 'Sending…' : `Order · R${p.price * (qty || 1)}`}</button>
      {msg && <p style={{ marginTop: 10, fontWeight: 600, color: msg.ok ? '#16803c' : '#B3261E' }}>{msg.t}</p>}
    </div>
  )
}

export default function WearShop() {
  return <>{WEAR.map(p => <Item key={p.id} p={p} />)}</>
}
