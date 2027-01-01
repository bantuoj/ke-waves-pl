'use server'

export type FormState = {
  status: 'idle' | 'success' | 'error'
  message: string
  errors?: Record<string, string>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ENQUIRY_TYPES = ['Artist', 'Brand / Sponsor', 'Distributor / Label', 'Venue', 'Creative', 'Press', 'Other']

function text(formData: FormData, key: string, max: number) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  if (text(formData, 'company_website', 200)) return { status: 'success', message: 'Thanks!' }

  const name = text(formData, 'name', 120)
  const email = text(formData, 'email', 200)
  const type = text(formData, 'type', 40)
  const organisation = text(formData, 'organisation', 160)
  const message = text(formData, 'message', 3000)

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please tell us your name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  if (!ENQUIRY_TYPES.includes(type)) errors.type = 'Choose an enquiry type.'
  if (message.length < 10) errors.message = 'Tell us a little more (at least 10 characters).'

  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Please fix the highlighted fields.', errors }
  }

  // Delivery hook: connect an email provider or database here to store/forward enquiries.
  console.log('[ke-waves] enquiry received', { type, organisation, at: new Date().toISOString() })

  return {
    status: 'success',
    message: `Asante, ${name.split(' ')[0]}! Your ${type.toLowerCase()} enquiry is in. We’ll be in touch soon.`,
  }
}

export async function submitTrack(_prev: FormState, formData: FormData): Promise<FormState> {
  if (text(formData, 'company_website', 200)) return { status: 'success', message: 'Thanks!' }

  const artist = text(formData, 'artist', 120)
  const email = text(formData, 'email', 200)
  const track = text(formData, 'track', 160)
  const link = text(formData, 'link', 500)
  const genre = text(formData, 'genre', 60)
  const consent = formData.get('consent') === 'on'

  const errors: Record<string, string> = {}
  if (artist.length < 2) errors.artist = 'Add your artist name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  if (track.length < 1) errors.track = 'Add the track title.'
  if (!isHttpUrl(link)) errors.link = 'Add a valid streaming or private link (https://…).'
  if (!consent) errors.consent = 'Please confirm you own or control the rights.'

  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Please fix the highlighted fields.', errors }
  }

  console.log('[ke-waves] track submission received', { genre, at: new Date().toISOString() })

  return {
    status: 'success',
    message: `“${track}” by ${artist} is in the queue. Our curators listen to every submission.`,
  }
}
