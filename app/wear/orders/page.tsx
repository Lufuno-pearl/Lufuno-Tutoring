import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '../../../lib/supabase/server'
import { isAdminEmail } from '../../../lib/admin'
import Status from './Status'

export const dynamic = 'force-dynamic'
const rand = (n: number) => 'R' + n.toLocaleString('en-ZA')

export default async function OrdersPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  if (!isAdminEmail(user.email)) redirect('/wear')
  const { data } = await supabase.from('merch_orders').select('*').order('created_at', { ascending: false })
  const orders = (data as any[]) || []
  const ids = Array.from(new Set(orders.map(o => o.user_id)))
  const { data: profs } = ids.length ? await supabase.from('profiles').select('id, full_name, email').in('id', ids) : { data: [] as any[] }
  const who = new Map((profs || []).map((p: any) => [p.id, p.full_name || p.email]))
  const sum = (st: string[]) => orders.filter(o => st.includes(o.status)).reduce((a, o) => a + o.total, 0)
  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: 16 }}>
      <div className="backbar" role="button"><Link href="/tutor" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'inherit', textDecoration: 'none' }}><span style={{ fontSize: 22, lineHeight: 1 }}>&#8249;</span><span>Back</span></Link></div>
      <h2>Tutor Wear orders</h2>
      <p className="meta">This money is kept apart from tutoring payments. It is profit for the app.</p>
      <div className="panel" style={{ padding: 16, marginBottom: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div><div className="meta">Paid (incl. delivered)</div><div style={{ fontSize: 24, fontWeight: 800 }}>{rand(sum(['paid', 'delivered']))}</div></div>
        <div><div className="meta">Waiting for payment</div><div style={{ fontSize: 24, fontWeight: 800 }}>{rand(sum(['requested']))}</div></div>
      </div>
      {orders.length === 0 && <p className="meta">No orders yet.</p>}
      {orders.map(o => (
        <div key={o.id} className="panel" style={{ padding: 14, marginBottom: 10, opacity: o.status === 'cancelled' ? 0.55 : 1 }}>
          <div style={{ fontWeight: 800 }}>{o.qty} × {o.item} · {rand(o.total)}</div>
          <div className="meta">{o.colour} · {o.fit} · {o.size}</div>
          <div style={{ marginTop: 6 }}>{who.get(o.user_id) || 'Tutor'} · {o.phone}</div>
          <div className="meta">{o.address}</div>
          <div className="meta" style={{ marginTop: 4 }}>{new Date(o.created_at).toLocaleDateString('en-ZA')}</div>
          <div style={{ marginTop: 8 }}><Status id={o.id} status={o.status} /></div>
        </div>
      ))}
    </div>
  )
}
