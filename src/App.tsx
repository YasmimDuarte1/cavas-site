import { useState, type FormEvent } from 'react'
import HeroFiberScene from './HeroFiberScene'

const WHATSAPP = 'https://wa.me/5584921872871'
const INSTAGRAM = 'https://www.instagram.com/soucavasnet/'
const waPlan = (speed: number) => `${WHATSAPP}?text=${encodeURIComponent(`Olá! Quero assinar o plano de ${speed} Mega da Cavas.`)}`

const nav = [
  { href: '#inicio', label: 'Início' },
  { href: '#por-que', label: 'Por que a Cavas' },
  { href: '#planos', label: 'Planos' },
  { href: '#cobertura', label: 'Cobertura' },
  { href: '#contato', label: 'Contato' },
]

const PROMO_PRICE = '49,90'
const planPerks = ['Internet ultrarrápida', 'Mais estabilidade', 'Instalação grátis*']
const plans = [
  { speed: 250, after: '69,99' },
  { speed: 350, after: '79,99' },
  { speed: 450, after: '89,99' },
  { speed: 550, after: '99,99', featured: true },
]

const reasons = [
  { icon: 'bolt', title: 'Velocidade de verdade', text: 'Fibra óptica ponta a ponta, com a mesma velocidade de download e upload que você contratou.' },
  { icon: 'shield', title: 'Conexão estável', text: 'Rede monitorada 24 horas para você não cair no meio da reunião, da aula ou da partida.' },
  { icon: 'pin', title: 'Gente daqui', text: 'Somos de Major Sales. Quando você precisa, quem atende conhece a sua rua.' },
  { icon: 'wifi', title: 'Wi-Fi que alcança', text: 'Roteadores de alta performance para o sinal chegar em todos os cômodos.' },
]

function Icon({ name }: { name: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (name) {
    case 'arrow': return <svg width="18" height="18" viewBox="0 0 24 24" {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    case 'check': return <svg width="16" height="16" viewBox="0 0 24 24" {...p}><path d="M5 12l5 5L20 7" /></svg>
    case 'headset': return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></svg>
    case 'bolt': return <svg width="24" height="24" viewBox="0 0 24 24" {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
    case 'shield': return <svg width="24" height="24" viewBox="0 0 24 24" {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
    case 'pin': return <svg width="24" height="24" viewBox="0 0 24 24" {...p}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
    case 'wifi': return <svg width="24" height="24" viewBox="0 0 24 24" {...p}><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" /><circle cx="12" cy="19" r="1" /></svg>
    case 'menu': return <svg width="24" height="24" viewBox="0 0 24 24" {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    default: return null
  }
}

function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label="Cavas Fibra Telecom, início">
      <svg width="36" height="32" viewBox="0 0 30 32" aria-hidden="true">
        <defs><linearGradient id="lg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#1f6bff" /><stop offset="1" stopColor="#5fb4ff" /></linearGradient></defs>
        {[0, 11].map((x) => <line key={x} x1={x + 4} y1="28" x2={x + 14} y2="4" stroke="url(#lg)" strokeWidth="5.5" strokeLinecap="round" />)}
      </svg>
      <span>
        <strong>CAVAS</strong>
        <small>FIBRA TELECOM</small>
      </span>
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cep, setCep] = useState('')
  const [coverage, setCoverage] = useState<null | 'ok' | 'invalid'>(null)

  const checkCoverage = (e: FormEvent) => {
    e.preventDefault()
    const digits = cep.replace(/\D/g, '')
    setCoverage(digits.length === 8 ? 'ok' : 'invalid')
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Principal">
            {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>)}
          </nav>
          <a className="btn btn-primary btn-sm header-cta" href="#planos">Quero ser Cavas <Icon name="arrow" /></a>
          <button className="menu-toggle" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" /></button>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero">
          <HeroFiberScene />
          <div className="hero-fade" aria-hidden="true" />
          <div className="container hero-content">
            <p className="eyebrow eyebrow-dot">Internet 100% fibra óptica</p>
            <h1>O futuro<br />chega <span className="accent">mais</span><br /><span className="accent-light">rápido.</span></h1>
            <p className="hero-lead">Velocidade que acompanha a sua vida. Conexão estável, suporte próximo e tecnologia de ponta em Major Sales.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#planos">Conheça nossos planos <Icon name="arrow" /></a>
              <a className="btn btn-ghost" href="#cobertura">Consultar disponibilidade</a>
            </div>
            <ul className="hero-checks">
              {['Instalação ágil', 'Wi-Fi de alta performance', 'Suporte humanizado'].map((t) => <li key={t}><Icon name="check" />{t}</li>)}
            </ul>
          </div>
          <p className="scroll-hint" aria-hidden="true">Role para explorar</p>
        </section>

        <section className="stats-wrap" aria-label="Destaques">
          <div className="container">
            <div className="stats">
              <div><p className="stat-num">550<small>Mega</small></p><p>de velocidade</p></div>
              <div><p className="stat-num">100<small>%</small></p><p>fibra até sua casa</p></div>
              <div><p className="stat-num">Local</p><p>atendimento de verdade</p></div>
            </div>
          </div>
        </section>

        <section id="por-que" className="section">
          <div className="container">
            <p className="eyebrow">Feita para acompanhar você</p>
            <h2>Muito além de<br /><span className="accent">internet rápida.</span></h2>
            <div className="reasons">
              {reasons.map((r) => (
                <article key={r.title} className="card reason">
                  <span className="reason-icon"><Icon name={r.icon} /></span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="planos" className="section section-dark">
          <div className="container">
            <p className="eyebrow">Planos</p>
            <h2>Escolha a velocidade<br /><span className="accent">da sua rotina.</span></h2>
            <div className="plans">
              {plans.map((p) => (
                <article key={p.speed} className={p.featured ? 'plan featured' : 'plan'}>
                  {p.featured && <span className="badge">Oferta de Natal</span>}
                  <p className="plan-speed">{p.speed}<small>Mega</small></p>
                  <p className="plan-price"><span>R$</span>{PROMO_PRICE}<small>/mês</small></p>
                  <p className="plan-note">nos 3 primeiros meses</p>
                  <p className="plan-after">A partir do 4º mês: <strong>R$&nbsp;{p.after}</strong></p>
                  <ul>{planPerks.map((k) => <li key={k}><Icon name="check" />{k}</li>)}</ul>
                  <a className={p.featured ? 'btn btn-primary' : 'btn btn-ghost'} href={waPlan(p.speed)} target="_blank" rel="noreferrer">Assinar agora</a>
                </article>
              ))}
            </div>
            <p className="plans-footnote">*Instalação grátis para planos com fidelidade. Consulte as condições com nossa equipe.</p>
          </div>
        </section>

        <section id="cobertura" className="section">
          <div className="container coverage">
            <div>
              <p className="eyebrow">Cobertura</p>
              <h2>A Cavas já chega<br /><span className="accent">na sua rua?</span></h2>
              <p className="muted">Digite o seu CEP e a gente confirma a disponibilidade da fibra no seu endereço.</p>
            </div>
            <form className="card coverage-form" onSubmit={checkCoverage}>
              <label htmlFor="cep">Seu CEP</label>
              <div className="field-row">
                <input id="cep" inputMode="numeric" placeholder="00000-000" value={cep} maxLength={9}
                  onChange={(e) => { setCep(e.target.value); setCoverage(null) }} />
                <button className="btn btn-primary" type="submit">Consultar</button>
              </div>
              {coverage === 'invalid' && <p className="form-msg error" role="alert">Digite um CEP com 8 números.</p>}
              {coverage === 'ok' && (
                <p className="form-msg" role="status">Recebemos o seu CEP. <a href={WHATSAPP} target="_blank" rel="noreferrer">Fale com a gente no WhatsApp</a> para confirmar o número da casa e agendar a instalação.</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer id="contato" className="site-footer">
        <div className="container footer-inner">
          <div>
            <Logo />
            <p className="muted">Internet 100% fibra óptica em Major Sales e região.</p>
          </div>
          <div>
            <h3>Contato</h3>
            <p><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp: (84) 92187-2871</a></p>
            <p><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram: @soucavasnet</a></p>
            <p>Major Sales, RN</p>
          </div>
          <div>
            <h3>Navegue</h3>
            {nav.slice(1).map((n) => <p key={n.href}><a href={n.href}>{n.label}</a></p>)}
          </div>
        </div>
        <p className="container copyright">© {new Date().getFullYear()} Cavas Fibra Telecom. Todos os direitos reservados.</p>
      </footer>

      <a className="float-help" href={WHATSAPP} target="_blank" rel="noreferrer"><Icon name="headset" /> Fale com a gente</a>
    </>
  )
}
