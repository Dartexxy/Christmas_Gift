import { useEffect, useRef, useState } from 'react'
import Chapter from './components/Chapter'
import FestiveVisual from './components/FestiveVisual'

const chapters = [
  {
	heading: 'Veselé Vianoce, Terezka moja! ❤️',
	body: 'Aj keď dnes nemôžeme byť spolu, chcel som ti aspoň takto poslať kúsok vianočnej atmosféry a niečo malé, čo som pripravil len pre teba 🥰',
	button: 'Pokračovať 🎄',
  },
  {
	heading: 'Trochu pomôžem Ježiškovi 😇',
	body: 'On roznáša darčeky každému, ale ja som sa ho rozhodol odbremeniť od jednej konkrétnej osoby. A to tak, že pripravím darček pre tú najúžasnejšiu slečnu na svete ❤️',
	button: 'A kto to asi bude? 👀',
  },
  {
	heading: 'No predsa Ty! 🥰',
	body: 'A chcel som, aby tvoj darček prišiel rovnako výnimočným spôsobom, ako si aj ty výnimočná ❤️ Tak som ti pripravil jednu malú vianočnú záhadu 😇',
	button: 'Sem s ňou! 😆',
  },
  {
	heading: 'Len pre Terezku ❤️',
	body: 'Tvoj darček je pripravený, ale je zamknutý heslom. Aby si ho mohla otvoriť, musíš si spomenúť na jednu vec z našich spoločných začiatkov 🥰',
	question: 'V ktorom meste sme boli prvýkrát spolu pozerať na vlaky? 😊',
	hint: 'Odpoveď je zároveň heslom k tvojmu darčeku 🔐',
	button: 'Už viem! 🎁',
  },
] as const

function Snowfall() {
  const flakes = Array.from({ length: 100 }, (_, index) => index)
  return (
	<div className="snowfall" aria-hidden="true">
	  {flakes.map((index) => (
		<span
		  key={index}
		  style={{
			'--left': `${(index * 37) % 100}%`,
			'--delay': `${(index * 1.7) % 12}s`,
			'--duration': `${9 + (index % 6)}s`,
			'--size': `${3 + (index % 3)}px`,
		  } as React.CSSProperties}
		/>
	  ))}
	</div>
  )
}

export default function App() {
  const [chapter, setChapter] = useState(0)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const total = 5

  useEffect(() => {
	headingRef.current?.focus()
  }, [chapter])

  const next = () => setChapter((current) => Math.min(current + 1, total - 1))
  const replay = () => setChapter(0)

  return (
	<main className="app-shell">
	  <Snowfall />
	  <div className="fairy-lights" aria-hidden="true">
		{Array.from({ length: 12 }, (_, index) => <i key={index} />)}
	  </div>

	  {chapter < 4 ? (
		<Chapter
		  headingRef={headingRef}
		  step={chapter}
		  total={total}
		  heading={chapters[chapter].heading}
		  body={chapters[chapter].body}
		  question={'question' in chapters[chapter] ? chapters[chapter].question : undefined}
		  hint={'hint' in chapters[chapter] ? chapters[chapter].hint : undefined}
		  button={chapters[chapter].button}
		  onNext={next}
		>
		  <FestiveVisual chapter={chapter} />
		</Chapter>
	  ) : (
		<Chapter
		  headingRef={headingRef}
		  step={4}
		  total={total}
		  heading="Tvoj darček je tu! 🎄❤️"
		  body="Tak a teraz už len stačí stiahnuť darček, zadať správne heslo a nechať sa prekvapiť 🥰 Dúfam, že ti urobí aspoň takú radosť, akú mne urobilo jeho pripravovanie ❤️"
		>
		  <FestiveVisual chapter={4} />
		  <div className="gift-actions">
			<a
			  className="button button-primary"
			  href={`${import.meta.env.BASE_URL}gift/Pre_Terezku_od_Jeziska.pdf`}
			  download="Pre_Terezku_od_Jeziska.pdf"
			>
			  🎁 Stiahnuť darček
			</a>
			<p className="password-note">Heslo je odpoveď na otázku z predchádzajúcej stránky. 😇</p>
			<p className="password-note">Začína sa veľkým písmenom a píše sa bez diakritiky.</p>
			<button className="button button-secondary" type="button" onClick={replay}>
			  Pozrieť si prianie ešte raz ❤️
			</button>
		  </div>
		</Chapter>
	  )}
	</main>
  )
}
