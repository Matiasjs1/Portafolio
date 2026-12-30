import { useEffect, useState, useMemo, useRef } from 'react'
import { useLanguage } from '../i18n/useLanguage.js'

export default function Carousel({ images = [], projectName = '' }) {
  const { t } = useLanguage()
  const validImages = useMemo(() => (images || []).filter(Boolean), [images])
  const [currentIndex, setCurrentIndex] = useState(0)
  const failedRef = useRef(new Set())

  useEffect(() => {
    setCurrentIndex(0)
    failedRef.current = new Set()
  }, [validImages])

  const goNext = () => setCurrentIndex((i) => (i + 1) % validImages.length)
  const goPrev = () => setCurrentIndex((i) => (i - 1 + validImages.length) % validImages.length)
  const goTo = (i) => setCurrentIndex(i)

  const handleImageError = () => {
    failedRef.current.add(currentIndex)
    if (failedRef.current.size < validImages.length) {
      goNext()
    }
  }

  useEffect(() => {
    if (validImages.length <= 1) return
    const next = (currentIndex + 1) % validImages.length
    const prev = (currentIndex - 1 + validImages.length) % validImages.length
    ;[validImages[next], validImages[prev]].forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [currentIndex, validImages])

  if (validImages.length === 0) return null

  return (
    <div className="carousel" role="group" aria-roledescription="carousel">
      {validImages.length > 1 && (
        <button className="nav prev" onClick={goPrev} aria-label={t.projects.prevSlide}>
          ‹
        </button>
      )}
      <img
        src={validImages[currentIndex]}
        alt={`${projectName} — ${currentIndex + 1} ${t.projects.imageOf} ${validImages.length}`}
        onError={handleImageError}
        loading="eager"
      />
      {validImages.length > 1 && (
        <button className="nav next" onClick={goNext} aria-label={t.projects.nextSlide}>
          ›
        </button>
      )}

      {validImages.length > 1 && (
        <>
          <div className="indicators">
            {validImages.map((_, i) => (
              <button
                key={i}
                className={i === currentIndex ? 'dot active' : 'dot'}
                onClick={() => goTo(i)}
                aria-current={i === currentIndex}
                aria-label={`${t.projects.goToImage} ${i + 1}`}
              />
            ))}
          </div>
          <div className="counter">
            {currentIndex + 1} / {validImages.length}
          </div>
        </>
      )}
    </div>
  )
}
