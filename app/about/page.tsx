import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CONTACT_EMAIL, PRESS_LINKS } from '@/lib/track-config'
import { PRESS_PACK_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About',
  description:
    '9cups is the house and garage project of Newtown, Wellington producer and DJ Maz Hermon: classic, lo-fi and soulful house, UK garage and a bit of 140, built on the Deluge.',
  alternates: { canonical: '/about' },
}

// COPY NOTE
// ---------
// The biography is the artist's own, from the EPK (docs/epk/bio.md, the
// version sent out in November 2026). Edit it there first and keep the two in
// step. It is split into headed sections so each answers one question on its
// own ("who is 9cups", "what does it sound like", "where is it from"): that is
// what search snippets and AI answers quote.

export default function AboutPage() {
  return (
    <main className="page-shell about" id="main">
      <header className="page-head">
        <p className="about-eyebrow">Newtown, Te Whanganui-a-Tara</p>
        <h1 className="page-title">About 9cups</h1>
      </header>

      <figure className="about-figure">
        {/* TODO: replace with the supplied press image. */}
        <Image
          src="/artist/maz-bw-wide.webp"
          alt="Maz Hermon, who makes music and DJs as 9cups"
          width={1600}
          height={900}
          className="about-img"
          priority
        />
      </figure>

      <div className="prose">
        <p className="prose-lead">
          Joyful house, UKG and bass bangers from Te Whanganui-a-Tara. Kitchen to club.
        </p>

        <h2>Who is 9cups</h2>
        <p>
          9cups is the house and garage project of Maz Hermon, a longtime beatmaker
          turned DJ. He was born in Whangārei and has lived in Newtown, Wellington,
          for the best part of twenty years. Tangata Tiriti with Sri Lankan ancestry,
          Maz grew up on boom-bap hip hop and came to dance music sideways. He spent
          years messing around with samplers, synths and drum machines and jamming
          with friends in projects like Western Dip and Roy G &amp; the BIVinators.
        </p>
        <p>
          The name comes from the Nine of Cups, the tarot&rsquo;s wish card, which
          stands for fulfilment, quiet abundance and being right where you are. The
          music chases that feeling: dancing with your friends when the selector gets
          it just right and everyone&rsquo;s cup runs over.
        </p>

        <h2>The sound</h2>
        <p>
          The sound moves between classic, lo-fi and soulful house and UK garage,
          usually around 132 bpm, with a bit of 140 when the room is ready. Every
          track starts on the Deluge, a sequencer made right here in Wellington. The
          beats still carry the swing of Dilla-era boom bap and a deep respect for the
          Chicago and Detroit underground. They also come out of years of unfinished
          ideas and late-night sessions, and a decision to stop chasing perfect,
          finish the music and let it loose.
        </p>
        <p>
          For fans of Moodymann, DJ Boring, Kerri Chandler and Seven Davis Jr.
        </p>

        <h2>In a set</h2>
        <p>
          9cups is happiest when a freshly made beat, bounced to a dub plate, gets
          people dancing in the sun in front of big subs, or when the latest find on
          the USB pulls stinky faces across the floor. In a set, expect house, UKG and
          bassline, with a few familiar tunes sprinkled in. The latest is an hour for
          Hanoi Community Radio, up on the <Link href="/mixes">mixes page</Link>.
        </p>

        <h2>Releases</h2>
        <p>
          New single <em>Catching A Feeling</em> is out now, following{' '}
          <em>And It Goes Like</em> and <em>Your Love</em> (via DRM NZ). You can{' '}
          <Link href="/stems">pull <em>Catching A Feeling</em> apart stem by stem</Link>{' '}
          in the browser. More tracks are on the way.
        </p>

        <h2>Press</h2>
        <ul className="prose-list">
          {PRESS_LINKS.map(item => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noreferrer noopener">
                {item.name}
              </a>
              {item.note && <span className="prose-note"> — {item.note}</span>}
            </li>
          ))}
        </ul>

        <h2>Bookings and press</h2>
        <p>
          For bookings, interviews or promos, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>

        {PRESS_PACK_URL ? (
          <p>
            <a
              className="about-download"
              href={PRESS_PACK_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              Download the press pack <span aria-hidden="true">&#8599;</span>
            </a>
          </p>
        ) : (
          // Rendering nothing beats rendering a link that goes nowhere.
          // Set PRESS_PACK_URL in lib/site-config.ts to switch this on.
          null
        )}
      </div>
    </main>
  )
}
