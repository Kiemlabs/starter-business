import type { RequestContext } from 'kiem/types'

export async function POST({ request }: RequestContext) {
  const data = await request.formData().catch(() => null)
  function field(key: string) {
    const values = data?.getAll(key)
    return values?.length === 1 && typeof values[0] === 'string' ? values[0].trim() : ''
  }

  const email = field('email')
  const piece = field('piece')
  const brief = field('brief')
  const errors = []
  if (email.length > 254 || !/^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]+$/.test(email))
    errors.push('Enter one email address like alex@example.org.')
  if (!['storage', 'seating', 'other'].includes(piece))
    errors.push('Choose a project type.')
  if (brief.length < 10 || brief.length > 2000)
    errors.push('Write a brief between 10 and 2,000 characters.')

  // Only fixed messages go into HTML. No contact data appears in the response or URL.
  if (errors.length) return new Response(`<!doctype html>
    <html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Check your brief · Maat</title><link rel="stylesheet" href="/style.css">
    <main class="frame notice"><h1>Check your brief</h1>
    <ul>${errors.map(message => '<li>' + message + '</li>').join('')}</ul>
    <a class="button" href="/contact/">Return to form</a></main></html>`,
    { status: 422, headers: { 'Content-Type': 'text/html; charset=utf-8' } })

  // Connect a delivery service here before accepting real enquiries.
  return new Response(null, { status: 303, headers: { Location: '/checked/' } })
}
