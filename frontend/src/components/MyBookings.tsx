import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Effect, Effects } from '@animate-ui/react/primitives/effects/effect';
import {
  RippleButton,
  RippleButtonRipples,
} from '@animate-ui/react/primitives/buttons/ripple';
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number';
import api from '../api';
import { getErrorMessage } from '../utils/errorHandler';
import { formatDateTime } from '../utils/dateUtils';
import DashboardShell from './layout/DashboardShell';

interface Booking{
  id: number;
  bookingDate: string;
  flightId: number;
  flightNumber: string;
  airlineName: string;
  estDepartureTime: string;
  estArrivalTime: string;
  customerId: number;
  customerFirstName: string;
  customerLastName: string;
}

export default function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMyBookings();
  }, []);

  const loadMyBookings = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const me = (await api.get('/users/current')).data;
      const key = `bookings:${me.email}`;
      const savedIds: number[] = JSON.parse(localStorage.getItem(key) ?? '[]');

      // Usar Promise.allSettled para ignorar IDs que ya no existen
      const results = await Promise.allSettled(
        savedIds.map(id => api.get(`/flights/book/${id}`))
      );

      const bookings = results
        .filter(r => r.status === 'fulfilled')
        .map(r => (r as PromiseFulfilledResult<{ data: Booking }>).value.data);

      setBookings(bookings);

      // Actualizar localStorage solo con IDs válidos
      const validIds = bookings.map(b => b.id);
      localStorage.setItem(key, JSON.stringify(validIds));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleBackToSearch = () => {
    navigate('/search');
  };

  return (
    <DashboardShell
      active="bookings"
      title="Mis reservas"
      subtitle="Tu historial de vuelos confirmados"
    >
      <div className="rounded-[28px] border border-white/50 bg-white/80 p-6 shadow-[0_24px_60px_rgba(7,38,61,0.12)] backdrop-blur-xl sm:p-8">
        {error && (
          <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-16 text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
            <p className="mt-4 text-slate-600">Cargando tus reservas...</p>
          </div>
        ) : bookings.length === 0 ? (
          <Effect fade blur slide={{ direction: 'up', offset: 20 }} className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-teal-100">
              <svg className="h-8 w-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="font-[Syne,sans-serif] text-xl font-bold text-slate-900">
              No tienes reservas
            </h3>
            <p className="mx-auto mt-2 max-w-md text-slate-600">
              Empieza buscando un vuelo y confirma tu primera reserva.
            </p>
            <RippleButton
              onClick={handleBackToSearch}
              hoverScale={1.03}
              className="relative mt-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b4f78] to-[#14b8a6] px-6 py-3 font-semibold text-white outline-none [--ripple-button-ripple-color:rgba(255,255,255,0.35)]"
            >
              Buscar vuelos
              <RippleButtonRipples />
            </RippleButton>
          </Effect>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 text-left">
              <p className="text-sm font-semibold text-slate-600">
                Total de reservas
              </p>
              <div className="rounded-full bg-gradient-to-r from-sky-100 to-teal-100 px-4 py-1.5 font-[Syne,sans-serif] text-lg font-bold text-slate-800">
                <SlidingNumber number={bookings.length} />
              </div>
            </div>

            <div className="grid gap-4">
            <Effects holdDelay={70} fade slide={{ direction: 'up', offset: 18 }}>
              {bookings.map((booking) => (
                <article
                  key={booking.id}
                  className="grid gap-4 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-white to-cyan-50/60 p-5 text-left shadow-sm md:grid-cols-4"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Aerolínea
                    </p>
                    <p className="mt-1 font-[Syne,sans-serif] text-lg font-bold text-slate-900">
                      {booking.airlineName}
                    </p>
                    <p className="mt-1 font-mono text-sm text-slate-600">{booking.flightNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Salida
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {formatDateTime(booking.estDepartureTime)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Llegada
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {formatDateTime(booking.estArrivalTime)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Fecha de reserva
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {formatDateTime(booking.bookingDate)}
                    </p>
                  </div>
                </article>
              ))}
            </Effects>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
