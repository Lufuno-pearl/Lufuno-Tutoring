'use server'
import { revalidatePath } from 'next/cache'
import { createClient } from '../../../lib/supabase/server'
import { isAdminEmail } from '../../../lib/admin'

export async function setOrderStatus(id: string, status: string) {
  if (!['requested', 'paid', 'delivered', 'cancelled'].includes(status)) return { ok: false }
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || !isAdminEmail(user.email)) return { ok: false }
  const { error } = await supabase.from('merch_orders').update({ status }).eq('id', id)
  revalidatePath('/wear/orders')
  return { ok: !error }
}
