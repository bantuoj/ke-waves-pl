// Central content store. Add new artists, events, playlists, projects,
// stories or gallery photos here and every section updates automatically.

export const INSTAGRAM_URL = 'https://www.instagram.com/ke_waves/'
export const INSTAGRAM_HANDLE = '@ke_waves'

export const spotifySearch = (q: string) =>
  `https://open.spotify.com/search/${encodeURIComponent(q)}`
export const instagramSearch = (q: string) =>
  `https://www.instagram.com/explore/search/keyword/?q=${encodeURIComponent(q)}`

export type Artist = {
  slug: string
  name: string
  genres: string[]
  scene: string
  bio: string
  image: string
  tone: 'blue' | 'pink' | 'yellow' | 'green' | 'orange' | 'purple'
}

export const artists: Artist[] = [
  {
    slug: 'muema-blessed',
    name: 'Muema Blessed',
    genres: ['Alternative', 'Soul'],
    scene: 'Nairobi',
    bio: 'An emerging Kenyan voice on the KE Waves radar. Verified biography, press photos and official links to be added once confirmed with the artist.',
    image: '/images/artist-1.png',
    tone: 'blue',
  },
  {
    slug: 'ila-nia',
    name: 'Ila Nia',
    genres: ['Neo-Soul', 'Alt R&B'],
    scene: 'Nairobi',
    bio: 'One of the artists we are listening to right now. Verified biography, press photos and official links to be added once confirmed with the artist.',
    image: '/images/artist-2.png',
    tone: 'pink',
  },
  {
    slug: 'nikki-wakaba',
    name: 'Nikki Wakaba',
    genres: ['Alt R&B', 'Afro-fusion'],
    scene: 'Nairobi',
    bio: 'A Kenyan artist shaping the current alternative sound. Verified biography, press photos and official links to be added once confirmed with the artist.',
    image: '/images/artist-3.png',
    tone: 'yellow',
  },
  {
    slug: 'blinky-bill',
    name: 'Blinky Bill',
    genres: ['Experimental', 'Electronic'],
    scene: 'Nairobi',
    bio: 'A long-standing force in Nairobi’s experimental and electronic scene. Listed here as a recommendation — not as a KE Waves collaborator.',
    image: '/images/artist-4.png',
    tone: 'green',
  },
  {
    slug: 'karun',
    name: 'Karun',
    genres: ['Alt R&B', 'Soul'],
    scene: 'Nairobi',
    bio: 'A distinctive voice in Kenyan alternative R&B. Listed here as a recommendation — not as a KE Waves collaborator.',
    image: '/images/artist-5.png',
    tone: 'orange',
  },
  {
    slug: 'xenia-manasseh',
    name: 'Xenia Manasseh',
    genres: ['R&B', 'Neo-Soul'],
    scene: 'Nairobi',
    bio: 'A Kenyan R&B and soul artist we keep on repeat. Listed here as a recommendation — not as a KE Waves collaborator.',
    image: '/images/artist-6.png',
    tone: 'purple',
  },
]

export type Playlist = {
  title: string
  subtitle: string
  tracks: number
  mood: string
  tone: 'red' | 'green' | 'blue' | 'pink' | 'yellow' | 'orange'
  href: string
}

export const playlists: Playlist[] = [
  {
    title: 'New Waves',
    subtitle: 'Fresh Kenyan releases, every Friday',
    tracks: 40,
    mood: 'Weekly',
    tone: 'red',
    href: spotifySearch('KE Waves New Waves'),
  },
  {
    title: 'Soft Life KE',
    subtitle: 'Neo-soul & alt R&B for late nights',
    tracks: 32,
    mood: 'Mellow',
    tone: 'pink',
    href: spotifySearch('KE Waves Soft Life'),
  },
  {
    title: 'Nairobi After Dark',
    subtitle: 'Afrohouse, amapiano & club cuts',
    tracks: 45,
    mood: 'Dance',
    tone: 'blue',
    href: spotifySearch('KE Waves Nairobi After Dark'),
  },
  {
    title: 'Left Field',
    subtitle: 'Experimental, indie & outsider sounds',
    tracks: 28,
    mood: 'Explore',
    tone: 'green',
    href: spotifySearch('KE Waves Left Field'),
  },
]

export type KeEvent = {
  id: string
  title: string
  series: 'Selects' | 'Sessions' | 'Experiences'
  date: string
  venue: string
  status: 'upcoming' | 'past'
  description: string
  image: string
  ticketUrl?: string
}

export const events: KeEvent[] = [
  {
    id: 'selects-04',
    title: 'KE Waves Selects Vol. 04',
    series: 'Selects',
    date: 'Date TBA · 2027',
    venue: 'Secret venue, Nairobi',
    status: 'upcoming',
    description:
      'An intimate evening of stripped-back live performances. Limited capacity — location revealed to ticket holders.',
    image: '/images/selects-session.png',
    ticketUrl: '#contact',
  },
  {
    id: 'sessions-rooftop',
    title: 'KE Waves Sessions: Rooftop',
    series: 'Sessions',
    date: 'Date TBA · 2027',
    venue: 'Nairobi CBD',
    status: 'upcoming',
    description:
      'DJ sets, live sets and golden-hour listening on a Nairobi rooftop. Lineup announcement coming soon.',
    image: '/images/nairobi-creatives.png',
    ticketUrl: '#contact',
  },
  {
    id: 'selects-03',
    title: 'KE Waves Selects Vol. 03',
    series: 'Selects',
    date: 'Past edition',
    venue: 'Nairobi',
    status: 'past',
    description: 'Placeholder for a past edition — add lineup, photos and recap video.',
    image: '/images/hero-live.png',
  },
  {
    id: 'selects-02',
    title: 'KE Waves Selects Vol. 02',
    series: 'Selects',
    date: 'Past edition',
    venue: 'Nairobi',
    status: 'past',
    description: 'Placeholder for a past edition — add lineup, photos and recap video.',
    image: '/images/backstage.png',
  },
  {
    id: 'experiences-listening',
    title: 'Listening Party Experience',
    series: 'Experiences',
    date: 'Past edition',
    venue: 'Nairobi',
    status: 'past',
    description: 'Placeholder for a community listening party — add details and photos.',
    image: '/images/crowd.png',
  },
]

export type Project = {
  title: string
  type: string
  description: string
  image: string
}

export const projects: Project[] = [
  {
    title: 'Studio Diaries',
    type: 'Content Series',
    description:
      'A behind-the-scenes series following Kenyan artists through the making of a record. Placeholder — replace with a confirmed project.',
    image: '/images/studio.png',
  },
  {
    title: 'Rooftop Frequencies',
    type: 'Live Collaboration',
    description:
      'A sunset live-music activation with Nairobi creatives. Placeholder — replace with a confirmed partnership.',
    image: '/images/nairobi-creatives.png',
  },
  {
    title: 'Backstage Pass',
    type: 'Photo Project',
    description:
      'A documentary photo project capturing the people behind the shows. Placeholder — replace with a confirmed project.',
    image: '/images/backstage.png',
  },
]

export type Story = {
  category: 'Interview' | 'Discovery' | 'Release' | 'Culture' | 'Industry'
  title: string
  excerpt: string
  readTime: string
  image: string
}

export const stories: Story[] = [
  {
    category: 'Culture',
    title: 'Why Nairobi’s underground is the most exciting room in African music',
    excerpt:
      'Small rooms, packed floors and artists who refuse to sound like anyone else. A look at the independent spaces building the next generation of Kenyan sound — and the community keeping them alive.',
    readTime: '6 min read',
    image: '/images/crowd.png',
  },
  {
    category: 'Discovery',
    title: 'Five Kenyan artists you need on your radar this year',
    excerpt:
      'From left-field electronics to soft-spoken soul, these are the names filling our playlists and our group chats. Placeholder editorial — replace with your published story.',
    readTime: '4 min read',
    image: '/images/artist-2.png',
  },
  {
    category: 'Industry',
    title: 'Owning your masters: a plain-language guide for Kenyan artists',
    excerpt:
      'Distribution, publishing and royalties explained without the jargon. Placeholder editorial — replace with your published story.',
    readTime: '8 min read',
    image: '/images/studio.png',
  },
  {
    category: 'Interview',
    title: 'In the room: notes from a KE Waves Selects night',
    excerpt:
      'What happens when you turn the lights down, the volume down and let the songs breathe. Placeholder editorial — replace with your published story.',
    readTime: '5 min read',
    image: '/images/selects-session.png',
  },
]

export const gallery = [
  { src: '/images/hero-live.png', alt: 'Performer on stage under red lights', caption: 'On stage' },
  { src: '/images/crowd.png', alt: 'Audience dancing at a music night', caption: 'The crowd' },
  { src: '/images/studio.png', alt: 'Producer at a mixing desk in a studio', caption: 'In the studio' },
  { src: '/images/backstage.png', alt: 'Musicians tuning instruments backstage', caption: 'Backstage' },
  { src: '/images/nairobi-creatives.png', alt: 'Young creatives on a Nairobi rooftop', caption: 'Nairobi' },
  { src: '/images/selects-session.png', alt: 'Intimate acoustic session with seated audience', caption: 'Selects' },
]
