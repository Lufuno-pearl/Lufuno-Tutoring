'use client'
import { useTransition } from 'react'
import { setOrderStatus } from './actions'

export default function Status({ id, status }: { id: string; status: string }) {
  const [pending, start] = useTransition()
  return (
    <select value={status} disabled={pending} onChange={e => start(async () => { await setOrderStatus(id, e.target.value) })}>
      <option value="requested">Requested</option>
      <option value="paid">Paid</option>
      <option value="delivered">Delivered</option>
      <option value="cancelled">Cancelled</option>
    </select>
  )
}
