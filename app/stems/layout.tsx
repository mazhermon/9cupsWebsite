import type { Metadata } from 'next'

// The stems page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Stem Player',
  description:
    'Play with the stems of Catching A Feeling by 9cups. Mute and unmute bass, drums, main and vocals in the browser, then listen on Bandcamp, SoundCloud, Spotify and Tidal.',
  alternates: { canonical: '/stems' },
}

export default function StemsLayout({ children }: { children: React.ReactNode }) {
  return children
}
