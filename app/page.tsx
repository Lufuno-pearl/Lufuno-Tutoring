import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '../lib/supabase/server'
import { isAdminEmail } from '../lib/admin'
import { GraduationCap, HandHeart } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function Home() {
  // Signed-in people go straight to their dashboard. The sign-up choices only show when signed out.
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    if (isAdminEmail(user.email)) redirect('/tutor')
    const { data: me } = await supabase.from('profiles').select('role, tier').eq('id', user.id).single()
    if (me?.role === 'partner') redirect('/partner')
    const { data: app } = await supabase.from('tutor_applications').select('id, status').eq('user_id', user.id).maybeSingle()
    if (app && (!me?.tier || app.status === 'accepted')) redirect('/apply')
    redirect('/portal')
  }
  const card = { padding: 0, overflow: 'hidden', marginBottom: 16, textAlign: 'left' as const }
  return (
    <div style={{ maxWidth: 520, margin: '0 auto', paddingBottom: 24 }}>
      <div style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', marginBottom: 18 }}>
        <img src="/welcome/hero.jpg" alt="Aid & Ace learners smiling" style={{ width: '100%', display: 'block', aspectRatio: '4 / 4.2', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,31,77,0) 45%, rgba(11,31,77,.92) 100%)' }} />
        <div style={{ position: 'absolute', left: 20, right: 20, bottom: 18, color: '#fff' }}>
          <div style={{ fontWeight: 800, letterSpacing: 3, fontSize: 13, color: '#F2C94C' }}>AID &amp; ACE TUTORING</div>
          <h1 style={{ fontSize: '1.9rem', lineHeight: 1.15, margin: '6px 0 4px', color: '#fff' }}>Fix the gaps. Ace the exam.</h1>
          <div style={{ fontSize: 15, opacity: 0.95 }}>Learn · Grow · Succeed</div>
        </div>
      </div>
      <p style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 14px' }}>Who's learning today?</p>

      <Link href="/login?tier=highschool" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="panel" style={card}>
          <img src="/welcome/highschool.jpg" alt="" style={{ width: '100%', height: 170, objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }} />
          <div style={{ padding: '14px 18px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <HandHeart size={34} color="#C99A2E" strokeWidth={1.6} />
            <div style={{ flex: 1 }}><h3 style={{ margin: 0 }}>High Schooler (Gr 8–12)</h3><div className="meta">Mathematics &amp; Physical Sciences</div></div>
            <span style={{ fontSize: '1.5rem', color: '#1D4ED8' }}>›</span>
          </div>
        </div>
      </Link>

      <Link href="/login?tier=university" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="panel" style={card}>
          <img src="/welcome/university.jpg" alt="" style={{ width: '100%', height: 170, objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }} />
          <div style={{ padding: '14px 18px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <GraduationCap size={34} color="#C99A2E" strokeWidth={1.6} />
            <div style={{ flex: 1 }}><h3 style={{ margin: 0 }}>University Student</h3><div className="meta">Basic Analysis, Calculus, Modelling, Stats &amp; more</div></div>
            <span style={{ fontSize: '1.5rem', color: '#1D4ED8' }}>›</span>
          </div>
        </div>
      </Link>

      <p className="meta" style={{ marginTop: 14, textAlign: 'center' }}>🔒 You pick once: high school or university.</p>
    </div>
  )
}
