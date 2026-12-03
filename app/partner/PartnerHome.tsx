'use client'
import { tileGradient } from '../tilePalette'
import ClassFeelings from '../character/ClassFeelings'
import { PageTitle, NavRow } from '../ui'
import FilesManager from '../tutor/FilesManager'
import { useState, useEffect, useLayoutEffect, ReactNode } from 'react'
import GroupSchedule from '../GroupSchedule'
import RoomPanel, { prefetchRoom } from '../room/RoomPanel'
import TodayAttendance from '../TodayAttendance'
import TabBarPortal, { scrollPageToTop } from '../TabBarPortal'
import { useRouter } from 'next/navigation'
import InstallButton from '../InstallButton'
import { heroScene } from '../portal/scenes'
import { QuoteCloud, StreakCard, TUTOR_QUOTES } from '../portal/HomeParts'
import { Check, ChevronLeft, Users as UsersIcon, CalendarDays, Wallet } from 'lucide-react'
import { FolderOpen, Pencil, UserPlus, Calendar, Inbox, Film, Users, Video, MapPin, ScrollText, Target, Home, Settings, CalendarClock, MessageCircle, Award } from 'lucide-react'

type Section = 'menu' | 'schedule' | 'availability' | 'open' | 'requests' | 'students' | 'videos' | 'areas' | 'tests' | 'files' | 'choice'
type Tab = 'home' | 'students' | 'messages' | 'requests' | 'room' | 'manage'

type TodaySession = { id: string; studentId?: string; subject: string; time: string; format: string; area?: string | null; meeting_link?: string | null; studentName: string }

type Props = {
  name: string
  avatarPath?: string | null
  me?: any
  feelingItems?: any[]
  streakRows?: any[]
  monthSessions?: number
  today: TodaySession[]
  markedToday?: Record<string, string>
  markAttendance?: (studentId: string, status: 'present' | 'absent') => Promise<any>
  openCount: number
  requestCount: number
  studentCount: number
  testCount: number
  tests: ReactNode
  availability: ReactNode
  open: ReactNode
  requests: ReactNode
  students: ReactNode
  messages: ReactNode
  videos: ReactNode
  areas: ReactNode
  choice?: ReactNode
  choiceBadge?: number
}

function Badge({ n }: { n: number }) {
  if (n <= 0) return null
  return (
    <span style={{ position: 'absolute', top: 10, right: 12, background: '#A6443A', color: '#fff', fontSize: '0.75rem', borderRadius: 100, minWidth: 22, height: 22, padding: '0 5px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}</span>
  )
}

function tabOf(section: Section): Tab | null {
  if (section === 'students') return 'students'
  if (section === 'open' || section === 'requests' || section === 'tests') return 'requests'
  if (section === 'availability' || section === 'videos' || section === 'areas' || section === 'schedule' || section === 'files' || section === 'choice') return 'manage'
  return null
}

const SECTIONS: Section[] = ['menu', 'schedule', 'availability', 'open', 'requests', 'students', 'videos', 'areas', 'tests', 'files', 'choice']
const TABS: Tab[] = ['home', 'students', 'messages', 'requests', 'room', 'manage']

export default function PartnerHome({ avatarPath, me, feelingItems, streakRows, monthSessions, markedToday, markAttendance, name, today, openCount, requestCount, studentCount, testCount, tests, availability, open, requests, students, messages, videos, areas, choice, choiceBadge }: Props) {
  const [section, setSection] = useState<Section>('menu')
  const [tab, setTab] = useState<Tab>('home')
  useEffect(() => { const t = setTimeout(() => { prefetchRoom() }, 500); return () => clearTimeout(t) }, [])
  const [ready, setReady] = useState(false)
  const router = useRouter()

  useLayoutEffect(() => {
    try {
      const saved = sessionStorage.getItem('partnerSection') as Section | null
      const savedTab = sessionStorage.getItem('partnerTab') as Tab | null
      if (saved && SECTIONS.includes(saved)) setSection(saved)
      if (savedTab && TABS.includes(savedTab)) setTab(savedTab)
    } catch (e) {}
    setReady(true)
  }, [])
  useEffect(() => {
    try { sessionStorage.setItem('partnerSection', section) } catch (e) {}
    const owner = tabOf(section)
    if (owner) setTab(owner)
  }, [section])
  useEffect(() => {
    try { sessionStorage.setItem('partnerTab', tab) } catch (e) {}
  }, [tab])

  const current: Tab = tabOf(section) || tab
  function go(t: Tab) {
    setTab(t)
    setSection(t === 'students' ? 'students' : 'menu')
    scrollPageToTop()
  }

  const tile = (label: string, icon: ReactNode, gradient: string, onClick: () => void, badge?: number) => (
    <div className="tile" style={{ cursor: 'pointer' }} onClick={onClick}>
      <div className="tile-art" style={{ background: tileGradient(label), position: 'relative' }}>
        {icon}
        {badge ? <Badge n={badge} /> : null}
      </div>
      <div className="tile-body"><div className="name">{label}</div></div>
    </div>
  )

  const Back = () => (
    <div className="backbar" role="button" onClick={() => setSection('menu')}><ChevronLeft size={22} /><span>Back</span></div>
  )

  let body: ReactNode = null

  if (section === 'students') body = <div><PageTitle title="My students" />{students}</div>
  else if (section === 'open') body = <div><Back /><PageTitle title="Requests needing a tutor" />{open}</div>
  else if (section === 'requests') body = <div><Back /><PageTitle title="Homework & video requests" />{requests}</div>
  else if (section === 'tests') body = <div><Back /><PageTitle title="Upcoming tests & exams" /><p className="meta">Topics your students told us to prepare for.</p>{tests}</div>
  else if (section === 'schedule') body = <div><Back /><PageTitle title="Schedule" /><GroupSchedule /></div>
  else if (section === 'availability') body = <div><Back /><PageTitle title="My availability" />{availability}</div>
  else if (section === 'areas') body = <div><Back /><PageTitle title="My subjects and areas" />{areas}</div>
  else if (section === 'choice') body = <div><Back /><PageTitle title="Tutor's Choice" />{choice}</div>
  else if (section === 'files') body = <div><Back /><FilesManager /></div>
  else if (section === 'videos') body = <div><Back /><PageTitle title="Manage videos" />{videos}</div>
  else if (tab === 'requests') {
    body = (
      <div>
        <PageTitle title="Requests" />
        <div className="card-grid">
          {tile('Homework & Video Requests', <Film size={36} color="#fff" />, 'linear-gradient(135deg, #E0956F, #C46B3E)', () => setSection('requests'), requestCount)}
          {tile('Upcoming Tests', <Target size={36} color="#fff" />, 'linear-gradient(135deg, #D96F8B, #B54767)', () => setSection('tests'), testCount)}
        </div>
      </div>
    )
  } else if (tab === 'messages') {
    body = (
      <div>
        <div className="title-bar"><a className="tb-back" role="button" aria-label="Back" onClick={() => go('home')}><ChevronLeft size={24} /></a><b>Messages</b></div>
        {messages}
      </div>
    )
  } else if (tab === 'room') {
    body = (
      <div>
        <div className="title-bar"><a className="tb-back" role="button" aria-label="Back" onClick={() => go('home')}><ChevronLeft size={24} /></a><b>Room</b></div>
        <RoomPanel />
      </div>
    )
  } else if (tab === 'manage') {
    body = (
      <div>
        <PageTitle title="Manage" />
        <div className="card-grid">
          {tile('Schedule', <Calendar size={36} color="#fff" />, 'linear-gradient(135deg, #8B6FD9, #6E4FC7)', () => setSection('schedule'))}
          {tile('My Availability', <Calendar size={36} color="#fff" />, 'linear-gradient(135deg, #6E4FC7, #4B2FA0)', () => setSection('availability'))}
          {tile('Files for students', <FolderOpen size={36} color="#fff" />, 'linear-gradient(135deg, #8B6FD9, #6E4FC7)', () => setSection('files'))}
          {tile('Manage Videos', <Video size={36} color="#fff" />, 'linear-gradient(135deg, #1FB6A3, #17897B)', () => setSection('videos'))}
          {tile("Tutor's Choice", <Award size={36} color="#fff" />, 'linear-gradient(135deg, #E0956F, #C46B3E)', () => setSection('choice'), choiceBadge)}
          {tile('Subjects & Areas', <MapPin size={36} color="#fff" />, 'linear-gradient(135deg, #D96F8B, #B54767)', () => setSection('areas'))}
          {tile('My Earnings', <Wallet size={36} color="#fff" />, 'linear-gradient(135deg, #2E7D4F, #1F5C38)', () => router.push('/earnings'))}
          {tile('Tutor Wear', <Award size={36} color="#fff" />, 'linear-gradient(135deg, #2E4BC6, #1B2F8F)', () => router.push('/wear'))}
          {tile('Appearance', <Settings size={36} color="#fff" />, 'linear-gradient(135deg, #D96FB5, #A8478F)', () => router.push('/appearance'))}
          {tile('Tutor Agreement', <ScrollText size={36} color="#fff" />, 'linear-gradient(135deg, #7A8FB0, #566B8F)', () => router.push('/terms/tutor'))}
        </div>
      </div>
    )
  } else {
    // home
    const firstName = (name || '').trim().split(' ')[0]
    const attention = openCount + requestCount + testCount
    body = (
      <div>
        <div className="remind" style={{ cursor: 'default' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="remind-k">{firstName ? `HELLO, ${firstName.toUpperCase()}` : 'WELCOME'}</div>
            <div className="remind-t">{today.length === 0 ? 'No sessions today' : `${today.length} session${today.length === 1 ? '' : 's'} today`}</div>
            {today.map(t => (
              <div key={t.id} className="meta" style={{ margin: '4px 0 0' }}>{String(t.time).slice(0, 5)} · {t.subject} · {t.studentName} · {t.format === 'physical' ? `In person${t.area ? ` (${t.area})` : ''}` : 'Online'}</div>
            ))}
            <div className="meta" style={{ margin: '8px 0 0' }}>{attention === 0 ? "You're all caught up." : `${attention} thing${attention === 1 ? '' : 's'} need your attention.`}</div>
          </div>
          <div className="remind-art" dangerouslySetInnerHTML={{ __html: heroScene(me?.sex) }} />
        </div>
        <StreakCard attendance={streakRows || []} mode="tutor" />
        <InstallButton hideWhenInstalled />
        <ClassFeelings items={feelingItems || []} onOpen={() => setSection('students')} />
        <div className="fstats">
          <div className="fstat f1"><div className="fic"><UsersIcon size={22} color="#fff" /></div><div><small>My students</small><div className="n">{studentCount}</div></div></div>
          <div className="fstat f2"><div className="fic"><Check size={22} color="#fff" /></div><div><small>Sessions this month</small><div className="n">{monthSessions || 0}</div></div></div>
          <div className="fstat f3"><div className="fic"><CalendarDays size={22} color="#fff" /></div><div><small>Today</small><div className="n">{today.length}</div></div></div>
        </div>

        {openCount > 0 && (
          <NavRow icon={<UserPlus size={20} />} tone="gold" title={<>{openCount} request{openCount === 1 ? '' : 's'} need a tutor</>} sub="Tap to claim a student." onClick={() => setSection('open')} />
        )}
        {requestCount > 0 && (
          <NavRow icon={<Pencil size={20} />} tone="pink" title={<>{requestCount} homework or video request{requestCount === 1 ? '' : 's'}</>} sub="Tap to answer." onClick={() => setSection('requests')} />
        )}
        {testCount > 0 && (
          <NavRow icon={<Target size={20} />} tone="purple" title={<>{testCount} test or exam this week</>} sub="Tap to see the topics to prepare." onClick={() => setSection('tests')} />
        )}
        <QuoteCloud quotes={TUTOR_QUOTES} />
      </div>
    )
  }

  const items: { id: Tab; label: string; icon: ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home size={20} /> },
    { id: 'students', label: 'Students', icon: <Users size={20} /> },
    { id: 'messages', label: 'Messages', icon: <MessageCircle size={20} /> },
    { id: 'requests', label: 'Requests', icon: <Inbox size={20} /> },
    { id: 'room', label: 'Room', icon: <Video size={20} /> },
    { id: 'manage', label: 'Manage', icon: <Settings size={20} /> },
  ]

  return (
    <div style={{ visibility: ready ? 'visible' : 'hidden' }}>
      {body}
      <TabBarPortal>
        {items.map(i => (
          <button key={i.id} className={current === i.id ? 'active' : ''} onClick={() => go(i.id)}>
            {i.icon}
            {i.label}
          </button>
        ))}
      </TabBarPortal>
    </div>
  )
}
