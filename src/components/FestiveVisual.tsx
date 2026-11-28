interface FestiveVisualProps {
  chapter: number
}

export default function FestiveVisual({ chapter }: FestiveVisualProps) {
  if (chapter === 0) {
	return (
	  <div className="tree-scene" aria-hidden="true">
		<div className="tree">
		  {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
		  <span className="tree-star">✦</span>
		  <span className="tree-trunk" />
		</div>
	  </div>
	)
  }

  if (chapter === 1) {
	return (
	  <div className="delivery-scene" aria-hidden="true">
		<div className="mini-tree">
		  <span className="mini-tree-star">✦</span>
		  <i /><i /><i /><i /><i /><i />
		  <b className="mini-tree-trunk" />
		</div>
		<div className="gift gift-small"><span /></div>
	  </div>
	)
  }

  if (chapter === 2) {
	return (
	  <div className="present-scene" aria-hidden="true">
		<div className="gift gift-large"><span /></div>
		<div className="gold-lock"><i /><b /></div>
	  </div>
	)
  }

  if (chapter === 3) {
	return (
	  <div className="lock-scene" aria-hidden="true">
		<div className="heart-lock"><i /><b>♥</b></div>
	  </div>
	)
  }

  return (
	<div className="final-gift-scene" aria-hidden="true">
	  <div className="open-gift">
		<span className="gift-lid" />
		<span className="gift-box" />
	  </div>
	  <div className="glow-envelope"><span>♥</span></div>
	  {Array.from({ length: 7 }, (_, index) => <i className="floating-heart" key={index}>♥</i>)}
	</div>
  )
}
