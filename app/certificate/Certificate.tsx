'use client'
import { useEffect, useRef, useState } from 'react'
import { Award, styleFor, wording, certNo, cleanPath } from '../../lib/prizes'

export type Sig = { full_name: string; title: string; d: string; w: number; h: number }

export function Emblem({ kind, size = 54, color = '#fff' }: { kind: string; size?: number; color?: string }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true } as any
  const st = { fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as any
  if (kind === 'up') return <svg {...p} {...st}><path d="M4 20V14M10 20V10M16 20V6" /><path d="M13 4h7v7" /><path d="M20 4l-8 8" /></svg>
  if (kind === 'cal') return <svg {...p} {...st}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="M8.5 15.5l2.5 2.5 4.5-5" /></svg>
  if (kind === 'heart') return <svg {...p} fill={color}><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" /></svg>
  if (kind === 'pi') return <svg {...p} {...st} strokeWidth={2.2}><path d="M4 7h16M8 7v11M16 7c0 8 0 11 3 11" /></svg>
  if (kind === 'atom') return <svg {...p} fill="none" stroke={color} strokeWidth={1.8}><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.8" fill={color} /></svg>
  if (kind === 'eps') return <svg {...p} {...st} strokeWidth={2.2}><path d="M17 6c-1-2-3-3-5-3-3 0-5 2-5 4 0 3 3 3 5 4-2 1-5 1-5 4 0 2 2 4 5 4 2 0 4-1 5-3" /></svg>
  return <svg {...p} {...st}><path d="M2 5c4-1 7 0 10 2 3-2 6-3 10-2v14c-4-1-7 0-10 2-3-2-6-3-10-2z" /><path d="M12 7v14" /></svg>
}

function Signature({ sig }: { sig?: Sig }) {
  if (!sig) return <div style={{ height: 62 }} />
  const d = cleanPath(sig.d)
  return (
    <svg width={220} height={62} viewBox={`0 0 ${sig.w} ${sig.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Signature of ${sig.full_name}`} fill="none" stroke="#1E1647" strokeWidth={Math.max(2, sig.w / 110)} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

// A fixed 1123 x 794 page (A4 landscape) that scales down to fit a phone.
export default function Certificate({ award, name, sigs }: { award: Award; name: string; sigs: Sig[] }) {
  const s = styleFor(award)
  const w = wording(award)
  const { c, deep, tint } = s
  const left = sigs.find(x => x.title === 'Founder') || sigs[0]
  const right = sigs.find(x => x.title === 'Co-founder') || sigs[1]
  const GOLD = '#B8892B'
  const serif = "'Fraunces',Georgia,serif"
  const corner = (pos: any, bd: any) => <div style={{ position: 'absolute', width: 70, height: 70, border: `2px solid ${GOLD}`, ...pos, ...bd }} />
  return (
    <div style={{ width: 1123, height: 794, boxSizing: 'border-box', background: `linear-gradient(180deg, ${tint} 0%, #fff 58%)`, position: 'relative', overflow: 'hidden', fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", color: '#1E1647' }}>
      <div style={{ position: 'absolute', inset: 0, border: `16px solid ${c}`, boxSizing: 'border-box' }} />
      <div style={{ position: 'absolute', inset: 28, border: `2px solid ${GOLD}` }} />
      {corner({ left: 44, top: 44 }, { borderRight: 0, borderBottom: 0 })}
      {corner({ right: 44, top: 44 }, { borderLeft: 0, borderBottom: 0 })}
      {corner({ left: 44, bottom: 44 }, { borderRight: 0, borderTop: 0 })}
      {corner({ right: 44, bottom: 44 }, { borderLeft: 0, borderTop: 0 })}
      <div style={{ position: 'absolute', left: 331, top: 190, opacity: 0.07 }}><Emblem kind={s.emblem} size={460} color={c} /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center' }}>
        <img src="/logo.png" alt="" width={84} height={84} style={{ borderRadius: 18, boxShadow: '0 6px 16px rgba(30,22,71,.18)' }} />
        <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: 3, color: deep, marginTop: 10 }}>AID &amp; ACE TUTORING</div>
        <div style={{ fontWeight: 700, fontSize: 11.5, letterSpacing: 5, color: c, marginTop: 4 }}>LEARN · GROW · SUCCEED</div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 224, textAlign: 'center' }}>
        <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 46, lineHeight: 1.1, color: GOLD, letterSpacing: 3 }}>CERTIFICATE OF ACHIEVEMENT</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 12, background: c, color: '#fff', borderRadius: 999, padding: '7px 22px', fontWeight: 800, fontSize: 14, letterSpacing: 2.5 }}><Emblem kind={s.emblem} size={18} />{s.seal}</div>
        <div style={{ fontFamily: serif, fontSize: 18, fontStyle: 'italic', fontWeight: 500, color: '#4F4878', marginTop: 16 }}>This certificate is proudly presented to</div>
        <div style={{ fontFamily: serif, fontWeight: 600, fontSize: name.length > 22 ? 48 : 60, lineHeight: 1.1, color: deep, marginTop: 8 }}>{name}</div>
        <div style={{ width: 460, height: 2, background: deep, margin: '8px auto 0' }} />
        <div className="cert-award" style={{ fontSize: 19, lineHeight: 1.45, fontWeight: 600, marginTop: 14, ['--cc' as any]: c }} dangerouslySetInnerHTML={{ __html: w.award }} />
        <div style={{ fontSize: 15, lineHeight: 1.4, color: '#4F4878', fontWeight: 600, marginTop: 4, padding: '0 160px' }} dangerouslySetInnerHTML={{ __html: w.line2 }} />
      </div>
      <div style={{ position: 'absolute', left: 120, right: 120, bottom: 84, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ width: 250, textAlign: 'center' }}><Signature sig={left} /><div style={{ height: 1, background: '#1E1647', marginTop: 2 }} /><div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 6 }}>{left?.full_name || 'Lufuno Pearl Moyo'}</div><div style={{ fontSize: 12.5, fontWeight: 600, color: '#4F4878' }}>{left?.title || 'Founder'}</div></div>
        <div style={{ position: 'relative', width: 110, height: 130 }}>
          <div style={{ position: 'absolute', left: 20, top: 80, width: 28, height: 50, background: c, transform: 'rotate(14deg)' }} />
          <div style={{ position: 'absolute', left: 62, top: 80, width: 28, height: 50, background: c, transform: 'rotate(-14deg)' }} />
          <div style={{ position: 'absolute', left: 0, top: 0, width: 110, height: 110, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #F6DE8D, ${GOLD})`, boxShadow: `0 0 0 4px #fff, 0 0 0 6px ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 82, height: 82, borderRadius: '50%', background: c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Emblem kind={s.emblem} size={44} /></div>
          </div>
        </div>
        <div style={{ width: 250, textAlign: 'center' }}><Signature sig={right} /><div style={{ height: 1, background: '#1E1647', marginTop: 2 }} /><div style={{ fontSize: 14.5, fontWeight: 800, marginTop: 6 }}>{right?.full_name || 'Neliswa Jones'}</div><div style={{ fontSize: 12.5, fontWeight: 600, color: '#4F4878' }}>{right?.title || 'Co-founder'}</div></div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 46, textAlign: 'center', fontSize: 11, fontWeight: 700, color: '#6b6790', letterSpacing: 1.5 }}>SIGNED DIGITALLY BY THE FOUNDERS · No. {certNo(award)}</div>
    </div>
  )
}

export function FitCertificate(props: { award: Award; name: string; sigs: Sig[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.33)
  useEffect(() => {
    const fit = () => { const w = box.current?.parentElement?.clientWidth || 360; setScale(Math.min(1, w / 1123)) }
    fit(); window.addEventListener('resize', fit); return () => window.removeEventListener('resize', fit)
  }, [])
  return (
    <div ref={box} className="cert-fit" style={{ width: 1123 * scale, height: 794 * scale, margin: '0 auto', overflow: 'hidden', borderRadius: 8, boxShadow: '0 0 0 1px var(--line)' }}>
      <div className="cert-page" style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: 1123, height: 794 }}><Certificate {...props} /></div>
    </div>
  )
}

export function PrintButton() {
  return <button className="btn btn-primary cert-print" style={{ width: '100%' }} onClick={() => window.print()}>Download as PDF</button>
}
