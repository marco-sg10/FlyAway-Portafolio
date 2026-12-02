import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Effect, Effects } from '@animate-ui/react/primitives/effects/effect';
import {
  RippleButton,
  RippleButtonRipples,
} from '@animate-ui/react/primitives/buttons/ripple';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number';
import { Shine } from '@animate-ui/react/primitives/effects/shine';
import api from '../api';
import { getErrorMessage } from '../utils/errorHandler';
import { formatDateTime } from '../utils/dateUtils';
import DashboardShell from './layout/DashboardShell';

interface Flight {
  id: number;
  airlineName: string;
  flightNumber: string;
  estDepartureTime: string;
  estArrivalTime: string;
  availableSeats: number;
}

interface SearchParams {
  flightNumber: string;
  airlineName: string;
  from: string;
  to: string;
}

export default function FlightSearch() {
  const navigate = useNavigate();
  const [params, setParams] = useState<SearchParams>({
    flightNumber: '',
    airlineName: '',
    from: '',
    to: ''
  });
  const [flights, setFlights] = useState<Flight[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [bookingMessage, setBookingMessage] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookingFlightId, setBookingFlightId] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParams({
      ...params,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setHasSearched(true);

    try {
      const { data } = await api.get('/flights/search', {
        params: {
          flightNumber: params.flightNumber || undefined,
          airlineName: params.airlineName || undefined,
          estDepartureTimeFrom: params.from
            ? new Date(params.from).toISOString()
            : undefined,
          estDepartureTimeTo: params.to
            ? new Date(params.to).toISOString()
            : undefined,
        },
      });

      const flights = data.items;
      setFlights(flights);

      if (flights.length === 0) {
        setError('No se encontraron vuelos');
      }
    } catch (err) {
      setError(getErrorMessage(err));
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setParams({
      flightNumber: '',
      airlineName: '',
      from: '',
      to: ''
    });
    setFlights([]);
    setError('');
    setHasSearched(false);
    setBookingMessage('');
    setBookingError('');
  };

  const handleBook = async (flightId: number) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setBookingError('Debes iniciar sesión para reservar');
      navigate('/login');
      return;
    }

    setBookingFlightId(flightId);
    setBookingError('');
    setBookingMessage('');

    try {
      console.log('Intentando reservar vuelo ID:', flightId);
      const { data } = await api.post('/flights/book', { flightId });
      setBookingMessage(`Reserva exitosa. ID: ${data.id}`);
      console.log('Reserva exitosa:', data);

      // Guardar ID en localStorage (para "Mis Reservas")
      const me = (await api.get('/users/current')).data;
      const key = `bookings:${me.email}`;
      const ids: number[] = JSON.parse(localStorage.getItem(key) ?? '[]');
      localStorage.setItem(key, JSON.stringify([...ids, data.id]));
      console.log('IDs guardados en localStorage:', [...ids, data.id]);

      // Nice to have: obtener detalle de la reserva
      const booking = (await api.get(`/flights/book/${data.id}`)).data;
      console.log('Detalle de reserva:', booking);

      // Actualizar asientos disponibles
      setFlights(flights.map(f =>
        f.id === flightId
          ? { ...f, availableSeats: f.availableSeats - 1 }
          : f
      ));
    } catch (err) {
      console.error('Error al reservar:', err);
      const errorMsg = getErrorMessage(err);
      
      // Mensajes personalizados para vuelos de prueba
      if (errorMsg.includes('Cannot book a past flight')) {
        setBookingError('No puedes reservar vuelos pasados. El vuelo LA100 hace 2 días no está disponible para reserva.');
      } else if (errorMsg.includes('Overlapping flight found')) {
        setBookingError('Ya tienes una reserva en ese horario. El vuelo SK120 se superpone con LA101. Reserva un vuelo en otro horario.');
      } else {
        setBookingError(errorMsg);
      }
    } finally {
      setBookingFlightId(null);
    }
  };

  const inputClassName =
    'w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-slate-800 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-200/60';

  return (
    <DashboardShell
      active="search"
      title="Búsqueda de vuelos"
      subtitle="Filtra por aerolínea, número o rango de salida"
    >
      <div className="space-y-6">
        <div className="rounded-[28px] border border-white/50 bg-white/75 p-6 shadow-[0_24px_60px_rgba(7,38,61,0.12)] backdrop-blur-xl sm:p-8">
          {error && (
            <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          {bookingMessage && (
            <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700">
              {bookingMessage}
            </div>
          )}

          {bookingError && (
            <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-sm font-medium text-rose-700">
              {bookingError}
            </div>
          )}

          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="text-left">
                <label htmlFor="flightNumber" className="mb-2 block text-sm font-semibold text-slate-700">
                  Número de vuelo
                </label>
                <input
                  type="text"
                  id="flightNumber"
                  name="flightNumber"
                  value={params.flightNumber}
                  onChange={handleChange}
                  className={inputClassName}
                  placeholder="LA123"
                />
              </div>

              <div className="text-left">
                <label htmlFor="airlineName" className="mb-2 block text-sm font-semibold text-slate-700">
                  Aerolínea
                </label>
                <input
                  type="text"
                  id="airlineName"
                  name="airlineName"
                  value={params.airlineName}
                  onChange={handleChange}
                  className={inputClassName}
                  placeholder="LATAM"
                />
              </div>

              <div className="text-left">
                <label htmlFor="from" className="mb-2 block text-sm font-semibold text-slate-700">
                  Fecha de salida (desde)
                </label>
                <input
                  type="datetime-local"
                  id="from"
                  name="from"
                  value={params.from}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>

              <div className="text-left">
                <label htmlFor="to" className="mb-2 block text-sm font-semibold text-slate-700">
                  Fecha de salida (hasta)
                </label>
                <input
                  type="datetime-local"
                  id="to"
                  name="to"
                  value={params.to}
                  onChange={handleChange}
                  className={inputClassName}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <RippleButton
                type="submit"
                disabled={loading}
                hoverScale={1.02}
                className="relative flex-1 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b4f78] via-[#0f7aa8] to-[#14b8a6] px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-900/20 outline-none disabled:cursor-not-allowed disabled:opacity-50 [--ripple-button-ripple-color:rgba(255,255,255,0.35)]"
              >
                {loading ? 'Buscando...' : 'Buscar vuelos'}
                <RippleButtonRipples />
              </RippleButton>
              <Button
                type="button"
                onClick={handleClear}
                hoverScale={1.02}
                className="rounded-2xl border border-slate-300 bg-white/80 px-6 py-3 font-semibold text-slate-700 outline-none"
              >
                Limpiar
              </Button>
            </div>
          </form>
        </div>

        {hasSearched && flights.length > 0 && (
          <Effect fade slide={{ direction: 'up', offset: 24 }}>
            <div className="rounded-[28px] border border-white/50 bg-white/80 p-6 shadow-[0_24px_60px_rgba(7,38,61,0.12)] backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3 text-left">
                <div>
                  <h2 className="font-[Syne,sans-serif] text-2xl font-bold text-slate-900">
                    Resultados
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {flights.length} vuelos encontrados
                  </p>
                </div>
                <Shine asChild enableOnHover color="rgba(15,122,168,0.35)">
                  <div className="rounded-full bg-gradient-to-r from-sky-100 to-teal-100 px-4 py-2 text-sm font-semibold text-slate-700">
                    Listos para reservar
                  </div>
                </Shine>
              </div>

              <div className="grid gap-4">
              <Effects holdDelay={70} fade slide={{ direction: 'up', offset: 18 }}>
                {flights.map((flight) => (
                  <article
                    key={flight.id}
                    className="grid gap-4 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50 p-5 text-left shadow-sm transition hover:border-teal-200 hover:shadow-md md:grid-cols-[1.2fr_1fr_1fr_auto] md:items-center"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        Aerolínea
                      </p>
                      <p className="mt-1 font-[Syne,sans-serif] text-lg font-bold text-slate-900">
                        {flight.airlineName}
                      </p>
                      <p className="mt-1 font-mono text-sm text-slate-600">{flight.flightNumber}</p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        Salida
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {formatDateTime(flight.estDepartureTime)}
                      </p>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        Llegada
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {formatDateTime(flight.estArrivalTime)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        Asientos
                      </p>
                      <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-100 to-teal-100 px-3 py-1.5 text-sm font-semibold text-slate-800">
                        <SlidingNumber number={flight.availableSeats} />
                        <span>disponibles</span>
                      </div>
                    </div>

                    <div className="md:justify-self-end">
                      <RippleButton
                        onClick={() => handleBook(flight.id)}
                        disabled={bookingFlightId === flight.id || flight.availableSeats === 0}
                        hoverScale={1.03}
                        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b4f78] to-[#14b8a6] px-5 py-3 text-sm font-semibold text-white outline-none disabled:cursor-not-allowed disabled:opacity-50 [--ripple-button-ripple-color:rgba(255,255,255,0.35)]"
                      >
                        {bookingFlightId === flight.id ? 'Reservando...' : 'Reservar'}
                        <RippleButtonRipples />
                      </RippleButton>
                    </div>
                  </article>
                ))}
              </Effects>
              </div>
            </div>
          </Effect>
        )}
      </div>
    </DashboardShell>
  );
}
