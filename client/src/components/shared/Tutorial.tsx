

import { useState } from 'react'
import { useTutorialContext } from './TutorialContext'

export function Tutorial() {
  const { active, canGoBack, currentStep, forwardLabel, start, close, advance, goBack } = useTutorialContext()
  const [hovering, setHovering] = useState(false)

  return (
    <>
      <div
        id="tutorial"
        className={`flex column go-right-just-center gap-sm p-right-1 ${!active ? 'tutorial-attention' : ''}`}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {!hovering ? (
          <p id="tutorial-indicator">📜</p>
        ) : (
          <div className="flex column go-center">
            <p style={{ fontSize: "1.2rem", letterSpacing: "1.5px", padding: "0 .3rem" }}>Primeira vez?</p>
            <div className="flex row gap-xsm">
              <p id="accept-tutorial" onClick={start}>ver tutorial</p>
            </div>
          </div>
        )}
      </div>

      {active && (
        <div id="tutorial-steps" className="flex column go-right gap-xsm">
          <p id="instruction">{currentStep?.instruction}</p>
          <div className="tutorial-controls flex row go-right gap-xsm">
            <button type="button" className="btn-instruction btn-close" onClick={close}>
              fechar ❌️
            </button>
            <button
              type="button"
              className="btn-instruction"
              onClick={() => window.location.reload()}
              aria-label="Atualizar a página"
              title="Atualizar a página"
            >
              atualizar
            </button>
            <button type="button" className="btn-instruction" onClick={goBack} disabled={!canGoBack}>
              voltar
            </button>
            <button type="button" id="tutorial-forward" className="btn-instruction" onClick={advance}>
              {forwardLabel}
            </button>
          </div>
        </div>
      )}
    </>
  )
}