import { motion } from "motion/react"
import {
  ChevronsDown,
  Droplets,
  MapPin,
  Snowflake,
  Sun,
  Wifi,
} from "lucide-react"

import { AuroraBackground } from "@/components/ui/aurora-background"
import { FocusCards } from "@/components/ui/focus-cards"
import { HoverEffect } from "@/components/ui/card-hover-effect"
import { Marquee } from "@/components/ui/marquee"
import { NumberTicker } from "@/components/ui/number-ticker"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import BlurText from "@/components/BlurText"
import SplitText from "@/components/SplitText"
import SpotlightCard from "@/components/SpotlightCard"

const AIRBNB_URL =
  "https://www.airbnb.mx/rooms/789259527135581520?adults=1&source_impression_id=p3_1672608524_js6nNAp%2Bz9mB5jxH&guests=1"

const img = (name: string) => `./img/galeria/${encodeURIComponent(name)}`

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Sobre nosotros" },
  { href: "#amenidades", label: "Amenidades" },
  { href: "#reservar", label: "Reservaciones" },
  { href: "#galeria", label: "Galería" },
]

const services = [
  {
    icon: Wifi,
    title: "Starlink wifi",
    text: "Internet de banda ancha de alta velocidad y baja latencia, satelital de 150 MB.",
  },
  {
    icon: Snowflake,
    title: "Aire acondicionado",
    text: "Cada área cuenta con aire para mantenerte fresco.",
  },
  {
    icon: Sun,
    title: "Calentadores solares",
    text: "Nos comprometemos con el medio ambiente y con preservar los hermosos paisajes de nuestro bello Tuxpan, usando energía solar.",
  },
  {
    icon: Droplets,
    title: "Zona de lavado",
    text: "Contamos con zona de lavado para mantener limpia e higiénica tu estancia con nosotros.",
  },
]

const amenities = [
  {
    title: "Alberca",
    description:
      "Relájate en la alberca con vista al mar, o pasa un gran momento con tu familia o amigos.",
    link: "#galeria",
  },
  {
    title: "Patio",
    description:
      "Sabemos que la fiesta es parte importante de tu estancia y la complementamos con un lugar magnífico para ti.",
    link: "#reservar",
  },
  {
    title: "Zona de recreación",
    description:
      "Reúnete con tus amigos o familia a desayunar, bailar o simplemente relajarte con la vista al mar.",
    link: "#servicios",
  },
  {
    title: "Patio trasero",
    description:
      "Nuestro patio trasero cuenta con medio baño y la zona de lavado para que siempre puedas usarlos.",
    link: "#amenidades",
  },
]

const counts = [
  { value: 12, label: "Clientes satisfechos", text: "Contamos el número de sonrisas" },
  { value: 365, label: "Reservaciones", text: "Hospédate en el paraíso" },
  { value: 8765.81, decimals: 2, label: "Horas de felicidad", text: "Vive aventuras memorables" },
  { value: 365, label: "Fechas disponibles", text: "¿Qué esperas? Las fechas se acaban" },
]

const gallery = [
  "_DSC0653.JPG",
  "_DSC1235.JPG",
  "_DSC1259.JPG",
  "_DSC1252.JPG",
  "_DSC1428.JPG",
  "Imagen PNG 22.png",
  "_DSC1267.JPG",
  "_DSC1353.JPG",
  "_DSC1391.JPG",
].map((name) => ({ title: "Casa Bien A Gusto", src: img(name) }))

const strip = [
  "_DSC1248.JPG",
  "_DSC1265.JPG",
  "_DSC1301.JPG",
  "_DSC1321.JPG",
  "_DSC1348.JPG",
  "_DSC1354.JPG",
  "_DSC1363.JPG",
  "_DSC1368.JPG",
  "_DSC1394.JPG",
  "_DSC1396.JPG",
].map(img)

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.78.12V9.77a5.7 5.7 0 0 0-.78-.05 5.68 5.68 0 1 0 5.68 5.68V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z" />
    </svg>
  )
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-12 flex flex-col items-center text-center">
      <BlurText
        text={title}
        animateBy="letters"
        direction="top"
        delay={60}
        className="text-4xl font-semibold tracking-tight md:text-5xl"
      />
      <p className="mt-4 max-w-2xl text-zinc-400">{subtitle}</p>
    </div>
  )
}

export default function App() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-zinc-950/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#inicio" className="flex items-center gap-2 font-semibold">
            <img src="./img/logoprov.png" alt="" className="h-8 w-8" />
            Casa Bien A Gusto
          </a>
          <nav className="hidden gap-6 text-sm text-zinc-300 md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-cyan-300">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={AIRBNB_URL}
            className="rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-medium text-zinc-950 transition hover:bg-cyan-400"
          >
            Reservar
          </a>
        </div>
      </header>

      {/* Hero: Aceternity Aurora Background + React Bits SplitText */}
      <section id="inicio">
        <AuroraBackground className="bg-zinc-950">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
            className="relative z-10 flex flex-col items-center gap-6 px-4 text-center"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
              Frente a la playa · Tuxpan, Ver. 🇲🇽
            </p>
            <SplitText
              text="Bienvenido a Casa Bien A Gusto"
              tag="h1"
              trigger="load"
              effect="rise"
              splitType="chars"
              delay={35}
              className="max-w-4xl text-4xl font-bold leading-tight text-white md:text-7xl"
            />
            <p className="max-w-xl text-lg text-zinc-300">
              Casa única con dos privados, alberca con vista al mar y todo lo que necesitas
              para una estancia inolvidable.
            </p>
            <a href="#servicios" aria-label="Bajar" className="mt-4 animate-bounce text-cyan-200">
              <ChevronsDown className="h-8 w-8" />
            </a>
          </motion.div>
        </AuroraBackground>
      </section>

      <main>
        {/* Servicios: React Bits SpotlightCard */}
        <section id="servicios" className="mx-auto max-w-6xl px-4 py-24">
          <SectionTitle
            title="Servicios"
            subtitle="Tenemos todo para que tu estancia sea inolvidable, sin preocupaciones."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map(({ icon: Icon, title, text }) => (
              <SpotlightCard
                key={title}
                theme="dark"
                spotlightColor="rgba(34, 211, 238, 0.25)"
                className="rounded-3xl p-8"
              >
                <Icon className="mb-4 h-8 w-8 text-cyan-300" />
                <h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
                <p className="text-zinc-400">{text}</p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Amenidades: Aceternity Card Hover Effect */}
        <section id="amenidades" className="mx-auto max-w-6xl px-4 py-24">
          <SectionTitle
            title="Amenidades"
            subtitle="¡Casa única | Dos maravillosos privados | Frente a la hermosa playa de Tuxpan, Ver. 🇲🇽!"
          />
          <HoverEffect items={amenities} className="lg:grid-cols-4" />
        </section>

        {/* Cifras: Magic UI Number Ticker */}
        <section className="border-y border-white/5 bg-zinc-900/50 py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 text-center sm:grid-cols-2 lg:grid-cols-4">
            {counts.map((c) => (
              <div key={c.label}>
                <NumberTicker
                  value={c.value}
                  decimalPlaces={c.decimals ?? 0}
                  className="text-5xl font-bold tracking-tight text-cyan-300"
                />
                <p className="mt-2 font-semibold text-white">{c.label}</p>
                <p className="text-sm text-zinc-400">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reservar: Magic UI Shimmer Button */}
        <section id="reservar" className="relative overflow-hidden py-28">
          <img
            src="./img/cta-bg.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center">
            <h2 className="text-4xl font-bold md:text-5xl">Reservar</h2>
            <p className="text-lg text-zinc-300">
              No esperes más, que los días pasan y los espacios se acaban.
            </p>
            <a href={AIRBNB_URL}>
              <ShimmerButton
                background="rgba(8, 145, 178, 1)"
                shimmerColor="#fde68a"
                className="px-8 py-4 text-lg font-semibold"
              >
                ¡Reservar ahora!
              </ShimmerButton>
            </a>
          </div>
        </section>

        {/* Galería: Aceternity Focus Cards + Magic UI Marquee */}
        <section id="galeria" className="py-24">
          <div className="px-4">
            <SectionTitle title="Galería" subtitle="Échale un vistazo al paraíso." />
            <FocusCards cards={gallery} />
          </div>
          <Marquee pauseOnHover className="mt-16 [--duration:50s]">
            {strip.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className="h-48 w-72 rounded-2xl object-cover"
              />
            ))}
          </Marquee>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-zinc-950 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold">Casa Bien A Gusto</h3>
            <p className="mt-1 italic text-zinc-400">Te esperamos</p>
            <p className="mt-4 flex gap-2 text-sm text-zinc-400">
              <MapPin className="h-4 w-4 shrink-0" />
              C. Laurel, La Calzada, Túxpam de Rodríguez Cano, Ver. 92773, México
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.tiktok.com/@casabienagusto?_t=8Yg5mbn9Ffp&_r=1"
                aria-label="TikTok"
                className="rounded-full bg-white/10 p-2 transition hover:bg-cyan-500"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/casabienagusto?igshid=Yzg5MTU1MDY="
                aria-label="Instagram"
                className="rounded-full bg-white/10 p-2 transition hover:bg-cyan-500"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              {navLinks.slice(0, 3).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-cyan-300">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-4 text-sm text-zinc-500">
          © CasaBienAGusto. Todos los derechos reservados · Diseñado por{" "}
          <a href="https://www.instagram.com/joelmtze_io/" className="hover:text-cyan-300">
            joelmtz_io
          </a>
        </div>
      </footer>
    </>
  )
}
