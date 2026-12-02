/*
  Este componente representa la estructura principal del panel de control de la aplicación FlyAway. 
  Contiene un encabezado con el título, subtítulo, botones de navegación y un botón para cerrar sesión.
  Además, utiliza efectos de animación para mejorar la experiencia del usuario.
*/

import { useNavigate } from 'react-router-dom';
import { Highlight } from '@animate-ui/react/primitives/effects/highlight';
import { Effect } from '@animate-ui/react/primitives/effects/effect';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { GradientText } from '@animate-ui/react/primitives/texts/gradient';
import { Shine } from '@animate-ui/react/primitives/effects/shine';
import { GradientBackground } from '../ui/GradientBackground';


/*
type define un contrato que establece qué propiedades espera recibir el componente y qué tipos deben tener
 */
type DashboardShellProps = {
  children: React.ReactNode;
  active: 'search' | 'bookings';
  title: string;
  subtitle: string;
};

export default function DashboardShell({
  children,
  active,
  title,
  subtitle,
}: DashboardShellProps) {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-slate-800">
      <div className="pointer-events-none absolute inset-0">
        <GradientBackground className="opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,196,120,0.18),transparent_35%),linear-gradient(180deg,rgba(7,28,48,0.15),rgba(232,244,248,0.92)_42%,#eef7fb_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <Effect fade blur slide={{ direction: 'down', offset: 24 }} className="mb-6">
          <header className="flex flex-col gap-4 rounded-3xl border border-white/40 bg-white/55 p-4 shadow-[0_20px_60px_rgba(7,38,61,0.12)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-center gap-3">
              <Shine asChild loop loopDelay={2400} color="rgba(255,255,255,0.7)">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="rounded-2xl bg-gradient-to-br from-[#0b4f78] to-[#14b8a6] px-3 py-2 shadow-lg shadow-cyan-900/20"
                >
                  <span className="font-[Syne,sans-serif] text-lg font-extrabold tracking-tight text-white">
                    FlyAway
                  </span>
                </button>
              </Shine>
              <div className="text-left">
                <p className="font-[Syne,sans-serif] text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Panel
                </p>
                <GradientText
                  text={title}
                  className="font-[Syne,sans-serif] text-2xl font-bold"
                  gradient="linear-gradient(90deg, #0b3d5c 0%, #0f7aa8 35%, #14b8a6 65%, #f59e0b 100%)"
                />
                <p className="mt-0.5 text-sm text-slate-600">{subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Highlight
                value={active}
                className="rounded-xl bg-gradient-to-r from-sky-500/25 to-teal-400/30"
                containerClassName="flex gap-1 rounded-2xl border border-slate-200/80 bg-white/70 p-1"
                mode="parent"
              >
                <button
                  type="button"
                  data-value="search"
                  onClick={() => navigate('/search')}
                  className={`relative z-10 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    active === 'search' ? 'text-slate-900' : 'text-slate-600'
                  }`}
                >
                  Buscar vuelos
                </button>
                <button
                  type="button"
                  data-value="bookings"
                  onClick={() => navigate('/my-bookings')}
                  className={`relative z-10 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    active === 'bookings' ? 'text-slate-900' : 'text-slate-600'
                  }`}
                >
                  Mis reservas
                </button>
              </Highlight>

              <Button
                type="button"
                hoverScale={1.03}
                onClick={handleLogout}
                className="rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm outline-none"
              >
                Cerrar sesión
              </Button>
            </div>
          </header>
        </Effect>

        <Effect fade slide={{ direction: 'up', offset: 28 }} delay={80}>
          {children}
        </Effect>
      </div>
    </div>
  );
}
