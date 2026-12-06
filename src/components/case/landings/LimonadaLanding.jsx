import { profile } from '../../../data'
import { trackOutbound, trackWhatsapp } from '../../../seo/analytics'
import { Breadcrumbs } from '../../page/Breadcrumbs'
import { Rise } from '../LandingKit'

// Landing del caso Limonada Pink: tienda online de accesorios y regalos.
// Todo sale del logotipo: rosa claro de fondo, magenta para el peso, y letras
// gruesas con la sombra en bloque del "PINK". Los colores son los del SVG.
const C = {
  claro: '#FCEEF5',
  blanco: '#FFFFFF',
  magenta: '#C80164',
  fucsia: '#F90081',
  orquidea: '#F22EBE',
  chicle: '#FF88E6',
  tinta: '#3A0020',
}
const BASE = '/casos/limonada/'
const mono = 'font-mono text-[11px] uppercase tracking-[0.22em]'
const display = { fontFamily: "'Bricolage Grotesque', var(--font-grotesk, sans-serif)" }
// La sombra en bloque del logotipo, hecha con capas de text-shadow.
const bloque = (c = C.magenta) => ({ ...display, textShadow: [1, 2, 3, 4, 5, 6].map((n) => `${n}px ${n}px 0 ${c}`).join(',') })

function Eyebrow({ children, light = false }) {
  return (
    <p className={`${mono} flex items-center gap-2.5`} style={{ color: light ? C.claro : C.magenta }}>
      <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: light ? C.chicle : C.fucsia }} />
      {children}
    </p>
  )
}

const PALETA = [
  { n: 'Magenta', h: C.magenta, t: C.blanco },
  { n: 'Fucsia', h: C.fucsia, t: C.blanco },
  { n: 'Orquídea', h: C.orquidea, t: C.blanco },
  { n: 'Chicle', h: C.chicle, t: C.tinta },
  { n: 'Rosa claro', h: C.claro, t: C.magenta },
]

const ORDEN = [
  { n: '01', t: 'Brand book', d: 'Las reglas primero, para que cualquiera produzca sin romper la marca.' },
  { n: '02', t: 'Tienda online', d: 'El lugar donde la marca se vuelve compra, ya con el sistema visual.' },
  { n: '03', t: 'Meta y Google', d: 'La pauta al final, cuando hay a dónde llevar a la gente.' },
]

// Categorías reales de la tienda (las carpetas del proyecto).
const CATEGORIAS = ['Llaveros', 'Nails', 'Cuadernos kawaii', 'Regalos']

export default function LimonadaLanding({ page }) {
  const behance = page.caseMeta?.externalUrl

  return (
    <div className="overflow-x-clip" style={{ background: C.claro, color: C.tinta }}>
      {/* 1 · Portada: el logotipo flotando */}
      <section className="relative flex min-h-[100svh] flex-col px-6 pb-12 md:px-12" style={{ background: `radial-gradient(120% 90% at 70% 40%, ${C.blanco} 0%, ${C.claro} 55%, #FFD3F1 100%)` }}>
        <div aria-hidden className="-mx-6 h-[5.5rem] md:-mx-12 dark:bg-[#3A0020]" />
        <div className="pt-6 [&_a]:!text-[#C80164] [&_span]:!text-[#C80164] [&_[aria-current]]:!text-[#3A0020]">
          <Breadcrumbs path={page.path} />
        </div>

        <div className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Limonada Pink · 2025</Eyebrow>
            <h1 className="mt-7 max-w-[15ch] text-balance text-[clamp(2.4rem,5.4vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em]" style={{ ...display, color: C.magenta }}>
              {page.h1}
            </h1>
            <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed" style={{ color: '#7A2350' }}>
              Brand book, tienda online y pauta en Meta y Google para una tienda de accesorios y regalos. En ese orden.
            </p>
          </div>
          <div className="relative lg:col-span-6">
            <div aria-hidden className="absolute inset-[18%] rounded-full blur-3xl" style={{ background: C.chicle, opacity: 0.45 }} />
            <img
              src={BASE + 'limonada-logo.svg'}
              alt="Logotipo de Limonada Pink: «Limonada» en letra cursiva sobre «PINK» en bloques gruesos con sombra magenta."
              
              width="710"
              height="382"
              className="nova-float relative mx-auto w-[90%] max-w-[600px]"
            />
          </div>
        </div>
      </section>

      {/* 2 · Paleta: cinco rosas */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.magenta, color: C.blanco }}>
        <Rise>
          <Eyebrow light>Color</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em]" style={display}>
            Cinco rosas. <span style={{ color: C.chicle }}>Ningún gris.</span>
          </h2>
        </Rise>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {PALETA.map((p, i) => (
            <Rise key={p.n} y={30 + i * 15} className={i === 4 ? 'col-span-2 sm:col-span-1' : ''}>
              <div className="flex aspect-[3/4] flex-col justify-between rounded-3xl p-5 ring-1 ring-white/25" style={{ background: p.h, color: p.t }}>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-80">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block text-xl font-extrabold tracking-[-0.02em]" style={display}>{p.n}</span>
                  <span className="mt-1 block font-mono text-xs opacity-80">{p.h}</span>
                </span>
              </div>
            </Rise>
          ))}
        </div>
      </section>

      {/* 3 · Logotipo y monograma */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Rise className="lg:col-span-5">
            <Eyebrow>Identidad</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]" style={{ ...display, color: C.magenta }}>
              Un logotipo para el nombre completo y un monograma para cuando no hay espacio.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed" style={{ color: '#7A2350' }}>
              El «LP» resuelve el avatar de Instagram, el ícono de la tienda y la etiqueta pequeña sin perder la sombra en bloque.
            </p>
          </Rise>
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <Rise className="col-span-2">
              <div className="flex items-center justify-center rounded-[2rem] p-8 md:p-12" style={{ background: C.blanco }}>
                <img src={BASE + 'limonada-logo.svg'} alt="Logotipo completo de Limonada Pink sobre blanco." loading="lazy" width="710" height="382" className="h-auto w-full max-w-[380px]" />
              </div>
            </Rise>
            <Rise y={50}>
              <div className="flex aspect-square items-center justify-center rounded-[2rem]" style={{ background: C.fucsia }}>
                <img src={BASE + 'limonada-icono.svg'} alt="Monograma LP de Limonada Pink sobre fucsia." loading="lazy" width="368" height="258" className="w-[62%]" />
              </div>
            </Rise>
            <Rise y={70}>
              <div className="flex aspect-square flex-col items-center justify-center gap-4 rounded-[2rem]" style={{ background: C.tinta }}>
                <span className="grid h-24 w-24 place-items-center overflow-hidden rounded-full ring-4 md:h-28 md:w-28" style={{ background: C.claro, '--tw-ring-color': C.chicle }}>
                  <img src={BASE + 'limonada-icono.svg'} alt="" loading="lazy" width="368" height="258" className="w-[78%]" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: C.chicle }}>Avatar</span>
              </div>
            </Rise>
          </div>
        </div>
      </section>

      {/* 4 · El orden: reglas, tienda, pauta */}
      <section className="px-6 py-24 md:px-12 md:py-32" style={{ background: C.tinta, color: C.blanco }}>
        <Rise>
          <Eyebrow light>El orden</Eyebrow>
          <h2 className="mt-5 max-w-4xl text-[clamp(2.2rem,5vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em]" style={bloque()}>
            Reglas primero. Pauta al final.
          </h2>
        </Rise>
        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {ORDEN.map((s, i) => (
            <Rise key={s.t} y={40 + i * 20}>
              <li className="h-full rounded-3xl p-7" style={{ background: i === 2 ? C.fucsia : 'rgba(255,255,255,.06)', border: `1px solid ${i === 2 ? C.fucsia : 'rgba(255,136,230,.25)'}` }}>
                <span className="font-mono text-xs" style={{ color: i === 2 ? C.claro : C.chicle }}>{s.n}</span>
                <p className="mt-8 text-3xl font-extrabold tracking-[-0.02em]" style={display}>{s.t}</p>
                <p className="mt-3 max-w-[30ch] text-sm leading-relaxed opacity-80">{s.d}</p>
              </li>
            </Rise>
          ))}
        </ol>
      </section>

      {/* 5 · La tienda y el anuncio, dibujados en HTML */}
      <section className="px-6 py-24 md:px-12 md:py-36">
        <Rise>
          <Eyebrow>Tienda y pauta</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-[clamp(2rem,3.8vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]" style={{ ...display, color: C.magenta }}>
            El anuncio y la tienda tienen que parecer la misma marca.
          </h2>
        </Rise>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
          {/* Tienda */}
          <Rise className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl shadow-[0_40px_90px_-40px_rgba(200,1,100,.45)]" style={{ background: C.blanco }}>
              <div className="flex items-center gap-2 px-5 py-3" style={{ background: C.claro }}>
                {[C.chicle, C.orquidea, C.magenta].map((c) => <span key={c} aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
                <span className="ml-3 truncate font-mono text-[11px]" style={{ color: C.magenta }}>limonadapinkstore.com</span>
              </div>
              <div className="flex items-center justify-between px-6 py-5">
                <img src={BASE + 'limonada-logo.svg'} alt="" loading="lazy" width="710" height="382" className="h-14 w-auto" />
                <span className="rounded-full px-4 py-2 text-xs font-bold text-white" style={{ background: C.magenta }}>Carrito</span>
              </div>
              <div className="flex flex-wrap gap-2 px-6">
                {CATEGORIAS.map((c, i) => (
                  <span key={c} className="rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ background: i === 0 ? C.fucsia : C.claro, color: i === 0 ? C.blanco : C.magenta }}>{c}</span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4 p-6 md:grid-cols-4">
                {[C.chicle, C.claro, C.orquidea, '#FFD3F1'].map((c, i) => (
                  <div key={i}>
                    <div className="aspect-square rounded-2xl" style={{ background: c }} />
                    <span aria-hidden className="mt-3 block h-2.5 w-4/5 rounded-full" style={{ background: C.claro }} />
                    <span aria-hidden className="mt-2 block h-2.5 w-2/5 rounded-full" style={{ background: '#FFD3F1' }} />
                  </div>
                ))}
              </div>
            </div>
          </Rise>

          {/* Anuncio en Meta */}
          <Rise y={70} className="lg:col-span-4">
            <div className="mx-auto max-w-[340px] overflow-hidden rounded-[2rem] border-[6px] shadow-[0_40px_90px_-40px_rgba(58,0,32,.6)]" style={{ borderColor: C.tinta, background: C.blanco }}>
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full" style={{ background: C.claro }}>
                  <img src={BASE + 'limonada-icono.svg'} alt="" loading="lazy" width="368" height="258" className="w-[80%]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold">Limonada Pink</span>
                  <span className="block text-[11px] opacity-60">Publicidad</span>
                </span>
              </div>
              <div className="relative grid aspect-square place-items-center" style={{ background: `linear-gradient(150deg, ${C.chicle}, ${C.fucsia})` }}>
                <img src={BASE + 'limonada-icono.svg'} alt="" loading="lazy" width="368" height="258" className="w-1/2 drop-shadow-[0_20px_30px_rgba(58,0,32,.35)]" />
              </div>
              <div className="flex items-center justify-between px-4 py-3" style={{ background: C.claro }}>
                <span aria-hidden className="h-2.5 w-28 rounded-full" style={{ background: '#FFD3F1' }} />
                <span className="rounded-md px-3 py-1.5 text-xs font-bold text-white" style={{ background: C.magenta }}>Comprar</span>
              </div>
            </div>
          </Rise>
        </div>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: C.magenta }}>Esquemas de la tienda y del anuncio, redibujados en HTML</p>
      </section>

      {/* 6 · Cierre */}
      <section className="px-6 py-28 text-center md:px-12 md:py-36" style={{ background: C.fucsia, color: C.blanco }}>
        <p className="mx-auto max-w-3xl text-balance text-[clamp(1.9rem,3.8vw,3.4rem)] font-extrabold leading-tight tracking-[-0.03em]" style={bloque(C.magenta)}>
          ¿Vas a pautar una marca que todavía no tiene reglas?
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={profile.whatsappLink}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackWhatsapp('limonada_landing')}
            className="rounded-full px-7 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
            style={{ background: C.blanco, color: C.magenta }}
          >
            Hablemos de tu marca
          </a>
          {behance && (
            <a
              href={behance}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackOutbound(behance, 'Ver brand book en Behance')}
              className="rounded-full border px-7 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'rgba(255,255,255,.5)' }}
            >
              Ver el brand book en Behance ↗
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
