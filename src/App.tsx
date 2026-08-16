import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'

const CONTRACT_ADDRESS = 'b8N6GZdFGsB3j8iq5wxHhFjzX9D7g7J7uMwL7gLpump'

const links = {
  x: 'https://x.com/IntCatSol',
  telegram: 'https://t.me/IntCatSol',
  pumpfun: `https://pump.fun/coin/HHM37z6BG4nCdpPwxJvV1MrUqWqpqMVJFRngyuptpump`,
  dexscreener: `https://dexscreener.com/solana/${CONTRACT_ADDRESS}`,
}

const XIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.9 2.6h3.3l-7.1 8.1 8.3 10.7h-6.5l-5.1-6.6-5.8 6.6H2.7l7.6-8.7-8-10.1h6.7l4.6 5.9 5.3-5.9Zm-1.2 16.9h1.8L8 4.4H6L17.7 19.5Z" />
  </svg>
)

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21.9 4.1 18.6 20c-.2 1-.8 1.2-1.6.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9-8.1c.4-.4-.1-.6-.6-.2L6.4 13.7 1.6 12.2c-1-.3-1-1 .2-1.5L20.5 3.5c.9-.3 1.7.2 1.4.6Z" />
  </svg>
)

const ExternalIcon = () => (
  <svg className="external-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const CopyIcon = () => (
  <svg className="copy-icon" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="9" y="8" width="10" height="11" />
    <path d="M15 8V5H5v11h4" />
  </svg>
)

const socials = [
  { label: 'X', href: links.x, Icon: XIcon },
  { label: 'Telegram', href: links.telegram, Icon: TelegramIcon },
]

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const fallbackCopy = (value: string) => {
  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  return copied
}

function App() {
  const [loaded, setLoaded] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const copyTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const loadTimer = window.setTimeout(() => setLoaded(true), 420)
    const onScroll = () => setScrolled(window.scrollY > 24)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('keydown', onKeyDown)

    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let observer: IntersectionObserver | undefined

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
    } else {
      document.documentElement.classList.add('motion-ready')
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          })
        },
        { threshold: 0.14, rootMargin: '0px 0px -7%' },
      )
      revealItems.forEach((item) => observer?.observe(item))
    }

    return () => {
      window.clearTimeout(loadTimer)
      window.clearTimeout(copyTimer.current)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKeyDown)
      observer?.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  const handleHeroMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    heroRef.current?.style.setProperty('--pointer-x', x.toFixed(3))
    heroRef.current?.style.setProperty('--pointer-y', y.toFixed(3))
  }

  const resetHero = () => {
    heroRef.current?.style.setProperty('--pointer-x', '0')
    heroRef.current?.style.setProperty('--pointer-y', '0')
  }

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTRACT_ADDRESS)
      } else if (!fallbackCopy(CONTRACT_ADDRESS)) {
        throw new Error('Copy command failed')
      }

      setCopied(true)
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const navigateTo = (id: string) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <div className={`site ${loaded ? 'is-loaded' : ''}`}>
      <div className="loader" aria-hidden="true">
        <img src="/images/intcat-icon-192.png" alt="" />
        <span>IntCat</span>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <button className="brand" type="button" onClick={() => navigateTo('top')} aria-label="IntCat home">
            <img src="/images/intcat-icon-192.png" alt="" />
            <span>IntCat</span>
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            <button type="button" onClick={() => navigateTo('about')}>About</button>
            <button type="button" onClick={() => navigateTo('token')}>Token</button>
            <button type="button" onClick={() => navigateTo('community')}>Community</button>
          </nav>

          <div className="header-actions">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                <Icon />
              </a>
            ))}
            <button
              className="menu-button"
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((current) => !current)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <nav className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} id="mobile-menu" aria-label="Mobile navigation">
          <button type="button" onClick={() => navigateTo('about')}>About</button>
          <button type="button" onClick={() => navigateTo('token')}>Token</button>
          <button type="button" onClick={() => navigateTo('community')}>Community</button>
          <a href={links.pumpfun} target="_blank" rel="noopener noreferrer">Pump.fun <ExternalIcon /></a>
        </nav>
      </header>

      <main>
        <section
          className="hero"
          id="top"
          ref={heroRef}
          onPointerMove={handleHeroMove}
          onPointerLeave={resetHero}
        >
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="overline">IntCat / Solana</p>
              <h1>IntCat</h1>
              <p className="hero-lead">The quiet office cat that found a permanent desk on Solana.</p>

              <div className="hero-actions">
                <a className="button button-dark" href={links.pumpfun} target="_blank" rel="noopener noreferrer">
                  Buy on Pump.fun
                  <ExternalIcon />
                </a>
                <button className="button button-light" type="button" onClick={() => navigateTo('about')}>
                  Meet IntCat
                </button>
              </div>

              <dl className="hero-meta">
                <div><dt>Ticker</dt><dd>IntCat</dd></div>
                <div><dt>Network</dt><dd>Solana</dd></div>
                <div><dt>Tax</dt><dd>0%</dd></div>
              </dl>
            </div>

            <div className="hero-visual" aria-label="IntCat portrait">
              <div className="hero-image-wrap">
                <img src="/images/intcat-main.png" alt="IntCat, a white office cat wearing a black tie on a blue hand-drawn background" />
              </div>
              <div className="image-caption">
                <span>01</span>
                <p>Clocked in<br />and online</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-inner">
            <header className="section-heading" data-reveal>
              <span>01 / About</span>
              <h2>Always online.<br />Never loud.</h2>
            </header>

            <div className="about-grid">
              <figure className="square-media" data-reveal>
                <div className="square-image">
                  <img src="/images/intcat-workstation.png" alt="IntCat working at an old computer" loading="lazy" />
                </div>
                <figcaption><span>Work mode</span><b>Blue shift, every day</b></figcaption>
              </figure>

              <div className="about-copy" data-reveal>
                <p>IntCat did not arrive with a loud pitch. He showed up with a black tie, an old monitor, and the patience to keep building.</p>
                <p>One late shift led him to Solana. The quiet desk became a meeting point for people who prefer consistency over noise.</p>
                <blockquote>One clear signal in a very loud feed.</blockquote>
              </div>
            </div>
          </div>
        </section>

        <section className="section token-section" id="token">
          <div className="section-inner">
            <header className="section-heading token-heading" data-reveal>
              <span>02 / Token</span>
              <h2>Only the essentials.</h2>
              <p>Clear structure. No extra paperwork.</p>
            </header>

            <div className="metrics" data-reveal>
              <article><span>01</span><small>Ticker</small><strong>IntCat</strong></article>
              <article><span>02</span><small>Network</small><strong>Solana</strong></article>
              <article><span>03</span><small>Tax</small><strong>0%</strong></article>
              <article><span>04</span><small>Type</small><strong>Community</strong></article>
            </div>

            <div className="contract-row" data-reveal>
              <div>
                <span>Contract address</span>
                <code>{CONTRACT_ADDRESS}</code>
              </div>
              <div className="contract-actions">
                <button className={copied ? 'is-copied' : ''} type="button" onClick={handleCopy}>
                  <CopyIcon />
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <a href={links.dexscreener} target="_blank" rel="noopener noreferrer">
                  Dexscreener
                  <ExternalIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section community" id="community">
          <div className="section-inner community-grid">
            <div className="community-copy" data-reveal>
              <span className="section-index">03 / Community</span>
              <h2>Pull up a chair.</h2>
              <p>The office stays calm, but the door is always open. Follow the updates, join the chat, or watch the signal move.</p>

              <div className="community-links">
                <a href={links.x} target="_blank" rel="noopener noreferrer">
                  <span><small>Desk notes</small>X / Twitter</span>
                  <ExternalIcon />
                </a>
                <a href={links.telegram} target="_blank" rel="noopener noreferrer">
                  <span><small>Office chat</small>Telegram</span>
                  <ExternalIcon />
                </a>
                <a href={links.pumpfun} target="_blank" rel="noopener noreferrer">
                  <span><small>Token page</small>Pump.fun</span>
                  <ExternalIcon />
                </a>
              </div>
            </div>

            <figure className="square-media community-media" data-reveal>
              <div className="square-image">
                <img src="/images/intcat-after-hours.png" alt="IntCat sleeping after office hours" loading="lazy" />
              </div>
              <figcaption><span>After hours</span><b>Back online soon</b></figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/images/intcat-icon-192.png" alt="" />
            <div><strong>IntCat</strong><span>Clocked in on Solana</span></div>
          </div>
          <div className="footer-links">
            <a href={links.x} target="_blank" rel="noopener noreferrer">X</a>
            <a href={links.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
            <a href={links.dexscreener} target="_blank" rel="noopener noreferrer">Dexscreener</a>
          </div>
          <p>IntCat is a community entertainment project. Crypto assets involve risk.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
