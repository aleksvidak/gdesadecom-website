import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Politika privatnosti - Igralište | Gde sa decom?',
  description: 'Politika privatnosti aplikacije Igralište i platforme Gde sa decom?',
  alternates: {
    canonical: 'https://gdesadecom.rs/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[880px] px-5 py-10 sm:px-8 sm:py-16">
        <article className="rounded-[28px] border border-hairline bg-white px-6 py-9 shadow-[0_2px_8px_rgba(15,23,43,0.04)] sm:px-11 sm:py-12">
          <header className="mb-12 border-b border-hairline pb-9">
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-indigo">
              Igralište · Gde sa decom?
            </p>
            <h1 className="mb-4 text-[clamp(36px,6vw,54px)] font-black leading-none tracking-[-0.045em] text-ink">
              Politika privatnosti
            </h1>
            <p className="text-sm font-medium text-ink-3">Poslednja izmena: Jul 2026</p>
          </header>

          <div className="space-y-9 text-[15px] leading-[1.72] text-ink-2 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_h3]:mb-2 [&_h3]:mt-4 [&_h3]:font-bold [&_h3]:text-ink [&_li::marker]:text-indigo [&_strong]:font-bold [&_strong]:text-ink">
            <section>
              <h2>1. Uvod</h2>
              <p>
                Dobrodošli u Igralište, mobilnu aplikaciju platforme &quot;Gde sa decom?&quot;. Ova
                politika privatnosti objašnjava kako prikupljamo, koristimo i štitimo vaše lične
                podatke. Korišćenjem aplikacije, prihvatate prakse opisane u ovom dokumentu.
              </p>
            </section>

            <section>
              <h2>2. Podaci koje prikupljamo</h2>
              <h3>2.1 Podaci koje vi dajete</h3>
              <ul className="list-disc space-y-1 pl-6">
                <li>Email adresa pri registraciji</li>
                <li>
                  Email adresa ako se na sajtu prijavite za obaveštenje o dostupnosti aplikacije —
                  koristimo je isključivo za to obaveštenje i možete zatražiti brisanje u svakom
                  trenutku
                </li>
                <li>Ime i prezime</li>
                <li>Informacije o organizaciji za pružaoce usluga</li>
              </ul>
              <h3>2.2 Automatski prikupljeni podaci</h3>
              <ul className="list-disc space-y-1 pl-6">
                <li>Podaci o uređaju i operativnom sistemu</li>
                <li>Podaci o korišćenju aplikacije (pregledane aktivnosti, pretrage)</li>
                <li>IP adresa i podaci o lokaciji (uz vašu dozvolu)</li>
              </ul>
            </section>

            <section>
              <h2>3. Kako koristimo vaše podatke</h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>Pružanje i poboljšanje usluge</li>
                <li>Personalizacija preporuka aktivnosti</li>
                <li>Komunikacija između roditelja i pružalaca aktivnosti</li>
                <li>Analitika korišćenja radi poboljšanja aplikacije</li>
                <li>Slanje obaveštenja (uz vašu dozvolu)</li>
              </ul>
            </section>

            <section>
              <h2>4. Deljenje podataka</h2>
              <p className="mb-3">Vaše podatke ne prodajemo trećim stranama. Podatke možemo deliti sa:</p>
              <ul className="list-disc space-y-1 pl-6">
                <li>
                  <strong>Supabase</strong> — baza podataka i autentifikacija (EU serveri)
                </li>
                <li>
                  <strong>Google Analytics</strong> — analitika korišćenja (anonimizovano)
                </li>
                <li>Nadležnim organima u slučaju zakonske obaveze</li>
              </ul>
            </section>

            <section>
              <h2>5. Bezbednost podataka</h2>
              <p>
                Koristimo standardne bezbednosne mere: SSL enkripcija, sigurno čuvanje lozinki
                (hashing), Row Level Security na bazi podataka. Nijedan sistem nije 100% siguran, ali
                preduzimamo sve razumne korake za zaštitu vaših podataka.
              </p>
            </section>

            <section>
              <h2>6. Vaša prava</h2>
              <ul className="list-disc space-y-1 pl-6">
                <li>Pravo na pristup vašim podacima</li>
                <li>Pravo na ispravku netačnih podataka</li>
                <li>Pravo na brisanje naloga i podataka</li>
                <li>Pravo na prenosivost podataka</li>
                <li>Pravo na povlačenje saglasnosti</li>
              </ul>
            </section>

            <section>
              <h2>7. Deca</h2>
              <p>
                Aplikacija je namenjena roditeljima. Ne prikupljamo podatke o deci.
              </p>
            </section>

            <section>
              <h2>8. Kontakt</h2>
              <p>
                Za pitanja o privatnosti, kontaktirajte nas:{' '}
                <a
                  href="mailto:kontakt@gdesadecom.rs"
                  className="font-bold text-indigo underline decoration-indigo/30 underline-offset-4 hover:text-indigo-deep"
                >
                  kontakt@gdesadecom.rs
                </a>
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
