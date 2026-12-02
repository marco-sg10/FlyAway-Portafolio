import { useNavigate } from 'react-router-dom';
import { Effect, Effects } from '@animate-ui/react/primitives/effects/effect';
import { GradientText } from '@animate-ui/react/primitives/texts/gradient';
import { MorphingText } from '@animate-ui/react/primitives/texts/morphing';
import { Shine } from '@animate-ui/react/primitives/effects/shine';
import {
  RippleButton,
  RippleButtonRipples,
} from '@animate-ui/react/primitives/buttons/ripple';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { GradientBackground } from '../components/ui/GradientBackground';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-svh overflow-hidden text-white">
      <div className="absolute inset-0">
        <GradientBackground />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.22),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(245,158,11,0.28),transparent_28%),linear-gradient(180deg,rgba(4,24,40,0.25)_0%,rgba(4,24,40,0.55)_100%)]" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl flex-col px-6 py-8 sm:px-8">
        <Effect fade slide={{ direction: 'down', offset: 16 }}>
          <div className="mb-10 flex items-center justify-between">
            <Shine asChild loop loopDelay={2800} color="rgba(255,255,255,0.55)">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-md">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
                <span className="font-[Syne,sans-serif] text-sm font-bold tracking-[0.2em] uppercase">
                  FlyAway
                </span>
              </div>
            </Shine>
          </div>
        </Effect>

        <section className="flex flex-1 flex-col justify-center pb-16 pt-4 text-left">
          <Effect fade blur slide={{ direction: 'up', offset: 36 }} zoom={{ initialScale: 0.96, scale: 1 }}>
            <p className="mb-4 font-[Syne,sans-serif] text-sm font-semibold uppercase tracking-[0.28em] text-white/75">
              Reserva con claridad
            </p>

            <h1 className="max-w-4xl font-[Syne,sans-serif] text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
              <GradientText
                text="FlyAway"
                neon
                className="block"
                gradient="linear-gradient(90deg, #ffffff 0%, #9be7ff 25%, #5eead4 55%, #fbbf24 85%, #ffffff 100%)"
              />
              <span className="mt-3 block text-4xl text-white/90 sm:text-5xl md:text-6xl">
                <span className="mr-3 text-white/70">para</span>
                <MorphingText
                  text={['viajar', 'explorar', 'descubrir', 'despegar']}
                  loop
                  holdDelay={2200}
                  className="inline-block min-w-[8ch] bg-gradient-to-r from-amber-200 via-white to-cyan-200 bg-clip-text text-transparent"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Encuentra y reserva vuelos con una experiencia limpia, rápida y lista para tu próxima ruta.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <RippleButton
                hoverScale={1.03}
                onClick={() => navigate('/login')}
                className="relative overflow-hidden rounded-2xl bg-white px-8 py-4 font-[Syne,sans-serif] text-base font-bold text-[#0b3d5c] shadow-[0_18px_40px_rgba(7,38,61,0.28)] outline-none [--ripple-button-ripple-color:rgba(15,122,168,0.35)]"
              >
                Iniciar sesión
                <RippleButtonRipples />
              </RippleButton>

              <Button
                hoverScale={1.03}
                onClick={() => navigate('/register')}
                className="rounded-2xl border border-white/45 bg-white/10 px-8 py-4 font-[Syne,sans-serif] text-base font-bold text-white outline-none backdrop-blur-md"
              >
                Crear cuenta
              </Button>
            </div>
          </Effect>
        </section>

        <section className="pb-8">
          <div className="grid gap-4 md:grid-cols-3">
            <Effects holdDelay={90} fade slide={{ direction: 'up', offset: 24 }} inView>
              <div className="h-full rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
                <p className="font-[Syne,sans-serif] text-lg font-bold">Rápido</p>
                <p className="mt-2 text-sm text-white/75">Busca y reserva en pocos pasos, sin fricción.</p>
              </div>
              <div className="h-full rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
                <p className="font-[Syne,sans-serif] text-lg font-bold">Seguro</p>
                <p className="mt-2 text-sm text-white/75">Tu sesión y reservas quedan protegidas con JWT.</p>
              </div>
              <div className="h-full rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
                <p className="font-[Syne,sans-serif] text-lg font-bold">Claro</p>
                <p className="mt-2 text-sm text-white/75">Resultados legibles y paneles ordenados tras el login.</p>
              </div>
            </Effects>
          </div>
        </section>
      </div>
    </div>
  );
}
