import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '../../lib/supabase/server'
import { isAdminEmail } from '../../lib/admin'
import WearShop from './WearShop'

export const dynamic = 'force-dynamic'

export default async function WearPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'partner' && !isAdminEmail(user.email)) redirect('/portal')
  return (
    <div className="cert-wrap" style={{ maxWidth: 520, margin: '0 auto', padding: 16 }}>
      <div className="backbar" role="button"><Link href="/partner" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'inherit', textDecoration: 'none' }}><span style={{ fontSize: 22, lineHeight: 1 }}>&#8249;</span><span>Back</span></Link></div>
      <h2>Tutor Wear</h2>
      <p className="meta">Wear it when you teach. Prices include delivery. After you order, we send you the payment details.</p>
      {isAdminEmail(user.email) && <p><Link href="/wear/orders" style={{ fontWeight: 700 }}>See all orders and who has paid ›</Link></p>}
      <WearShop />
    </div>
  )
}
