'use server'
import { createClient } from '../../lib/supabase/server'
import { sendEmail } from '../../lib/email'
import { ADMIN_EMAILS } from '../../lib/admin'
import { WEAR, SIZES, FITS } from './products'

export async function orderWear(f: { id: string; colour: string; fit: string; size: string; qty: number; phone: string; address: string }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { ok: false, message: 'Please log in again.' }
  const p = WEAR.find(x => x.id === f.id)
  if (!p || !p.colours.includes(f.colour) || !FITS.includes(f.fit) || !SIZES.includes(f.size)) return { ok: false, message: 'Pick a colour, fit and size.' }
  const qty = Math.round(Number(f.qty))
  if (!(qty >= 1 && qty <= 10)) return { ok: false, message: 'Quantity must be 1 to 10.' }
  const phone = f.phone.trim(), address = f.address.trim().replace(/\s+/g, ' ')
  if (phone.length < 9) return { ok: false, message: 'Add a phone number we can reach you on.' }
  if (address.length < 10) return { ok: false, message: 'Add your full delivery address.' }
  const total = p.price * qty
  const { error } = await supabase.from('merch_orders').insert({ user_id: user.id, item: p.name, colour: f.colour, fit: f.fit, size: f.size, qty, total, phone, address })
  if (error) return { ok: false, message: 'Orders are not switched on yet. Please tell the owners.' }
  const text = `New Tutor Wear order\n\n${qty} x ${p.name}\nColour: ${f.colour}\nFit: ${f.fit}\nSize: ${f.size}\nTotal: R${total} (delivery included)\n\nFrom: ${user.email}\nPhone: ${phone}\nAddress: ${address}\n\nSend them the payment details.`
  await Promise.all(ADMIN_EMAILS.map(e => sendEmail(e, 'New Tutor Wear order', text)))
  return { ok: true, message: `Order sent. Total R${total}, delivery included. We will contact you with payment details.` }
}
