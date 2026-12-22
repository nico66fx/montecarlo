// Barra, cierre y pie comunes a las herramientas, con el diseño de nico66fx.com/pro.
import type { ReactNode } from 'react';

export const TELEGRAM = 'https://t.me/cfcommfree';
export const PRO = 'https://nico66fx.com/pro/';

type Id = 'backtest' | 'montecarlo' | 'battlebots' | 'promptlab' | 'muros';

const WEBS: { id: Id; n: string; u: string }[] = [
  { id: 'backtest', n: 'Backtest Analyzer', u: 'https://nico66fx.github.io/backtest/' },
  { id: 'montecarlo', n: 'Monte Carlo', u: 'https://nico66fx.github.io/montecarlo/' },
  { id: 'battlebots', n: 'Battle Bots', u: 'https://nico66fx.github.io/battlebots/' },
  { id: 'promptlab', n: 'Prompt Lab', u: 'https://nico66fx.com/tools/prompt-lab/' },
  { id: 'muros', n: 'Muros del Nasdaq', u: 'https://nico66fx.com/muros/' },
];

const TRAZOS: Record<string, ReactNode> = {
  enviar: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  candado: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  subir: <><path d="M12 16V4m0 0L8 8m4-4 4 4" /><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></>,
  flecha: <path d="M5 12h14M13 6l6 6-6 6" />,
  lista: <path d="M4 19V9m5 10V5m5 14v-7m5 7V8" />,
  curva: <path d="m3 17 6-6 4 4 8-9M15 6h6v6" />,
  copa: <><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z" /><path d="M7 6H4v1a4 4 0 0 0 3 4M17 6h3v1a4 4 0 0 1-3 4" /></>,
  balanza: <path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0Zm14 0-3 7a3 3 0 0 0 6 0Z" />,
};

export function Ico({ n }: { n: keyof typeof TRAZOS | string }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      {TRAZOS[n]}
    </svg>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="n66g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0b1220" />
      <rect x="2" y="2" width="60" height="60" rx="12" fill="none" stroke="url(#n66g)" strokeWidth="2" />
      <path d="M14 44 L14 22 L26 22 L36 34 L36 22 L42 22 L42 44 L36 44 L26 32 L26 44 Z" fill="url(#n66g)" />
      <circle cx="50" cy="20" r="4" fill="#22d3ee" />
    </svg>
  );
}

export function Barra({ actual }: { actual: Id }) {
  return (
    <header className="topbar print:hidden">
      <div className="wrap topbar__in">
        <a href="https://nico66fx.com/tools/" className="marca" title="Todas las herramientas">
          <Logo />
          <span>
            nico66fx <b>Tools</b>
          </span>
        </a>
        <nav className="nav" aria-label="Herramientas">
          <ul className="nav__lista">
            {WEBS.map((w) => (
              <li key={w.id}>
                <a className="nav__a" href={w.u} aria-current={w.id === actual ? 'page' : undefined}>
                  {w.n}
                </a>
              </li>
            ))}
          </ul>
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="btn-primary btn--sm">
            <Ico n="enviar" /> <span>Telegram<span className="largo"> gratis</span></span>
          </a>
          <details className="menu">
            <summary>
              <svg className="ico abrir" viewBox="0 0 24 24" aria-hidden="true">{TRAZOS.menu}</svg>
              <svg className="ico cerrar" viewBox="0 0 24 24" aria-hidden="true">{TRAZOS.x}</svg>
              <span className="sr">Menú</span>
            </summary>
            <div className="menu__panel">
              {WEBS.map((w) => (
                <a key={w.id} href={w.u} aria-current={w.id === actual ? 'page' : undefined}>
                  {w.n}
                </a>
              ))}
              <a href="https://nico66fx.com/tools/">Todas las herramientas</a>
              <a href={PRO}>nico66fx PRO</a>
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}

/** Cierre de cada herramienta: Telegram primero, PRO después. */
export function CommunityCTA() {
  return (
    <section className="cierre print:hidden">
      <div>
        <span className="eyebrow">Gratis · Telegram</span>
        <h2>Lo próximo sale primero en Telegram</h2>
        <p>Cada semana suelto algo nuevo: un robot, un indicador o un prompt, con su vídeo y su guía.</p>
      </div>
      <div className="cierre__cta">
        <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="btn-primary btn--lg">
          <Ico n="enviar" /> Entrar gratis
        </a>
        <a href={PRO} className="btn-secondary">
          Ver nico66fx PRO <Ico n="flecha" />
        </a>
      </div>
    </section>
  );
}

export function Pie({ children }: { children: ReactNode }) {
  return (
    <footer className="pie print:hidden">
      <div className="wrap">
        <a href="https://nico66fx.com/tools/" className="marca">
          <Logo />
          <span>
            nico66fx <b>Tools</b>
          </span>
        </a>
        <nav className="pie__nav" aria-label="Más de nico66fx">
          <a href="https://nico66fx.com/tools/">Todas las herramientas</a>
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer">Telegram gratis</a>
          <a href={PRO}>nico66fx PRO</a>
          <a href="https://nico66fx.com/pro/divulgacion-de-riesgo.html">Divulgación de riesgo</a>
        </nav>
        <p className="pie__avisos">{children}</p>
        <p className="pie__base">© 2026 nico66fx</p>
      </div>
    </footer>
  );
}
