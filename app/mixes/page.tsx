import type { Metadata } from 'next'
import ReleaseList from '@/components/ReleaseList/ReleaseList'
import { MIXES } from '@/lib/releases'

export const metadata: Metadata = {
  title: 'DJ Mixes',
  description: 'DJ mixes and radio shows from 9cups: house, UK garage, bassline and a bit of 140, out of Wellington, Aotearoa.',
  alternates: { canonical: '/mixes' },
}

export default function MixesPage() {
  return (
    <ReleaseList
      title="Mixes"
      lede="Long-form sets and radio shows. Players load when you press them, not before."
      releases={MIXES}
      emptyNote="No mixes up yet. They land here as they go out."
    />
  )
}
