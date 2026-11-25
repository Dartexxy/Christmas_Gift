import type { ReactNode, RefObject } from 'react'

interface ChapterProps {
  headingRef: RefObject<HTMLHeadingElement | null>
  step: number
  total: number
  heading: string
  body: string
  question?: string
  hint?: string
  button?: string
  onNext?: () => void
  children: ReactNode
}

export default function Chapter({
  headingRef,
  step,
  total,
  heading,
  body,
  question,
  hint,
  button,
  onNext,
  children,
}: ChapterProps) {
  return (
	<article className="chapter-card" key={step} aria-labelledby={`chapter-heading-${step}`}>
	  <div className="progress" aria-label={`Kapitola ${step + 1} z ${total}`}>
		{Array.from({ length: total }, (_, index) => (
		  <span key={index} className={index <= step ? 'active' : ''} />
		))}
	  </div>

	  <header>
		<h1 id={`chapter-heading-${step}`} ref={headingRef} tabIndex={-1}>{heading}</h1>
	  </header>

	  <p className="chapter-body">{body}</p>
	  {question && <p className="riddle-question">{question}</p>}
	  {hint && <p className="riddle-hint">{hint}</p>}

	  {children}

	  {button && onNext && (
		<button className="button button-primary" type="button" onClick={onNext}>
		  {button}
		</button>
	  )}
	</article>
  )
}
