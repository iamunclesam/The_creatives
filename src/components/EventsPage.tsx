import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, Clock, Users, Calendar, CheckCircle2 } from 'lucide-react';
import { upcomingEvents } from '../data/summitData';
import { UpcomingEvent } from '../types';

const EventCard: React.FC<{ event: UpcomingEvent; onRegisterClick: () => void; fullWidth?: boolean }> = ({
  event,
  onRegisterClick,
  fullWidth = false,
}) => {
  return (
    <div className={`picasso-card flex flex-col justify-between space-y-5 p-6 hover:translate-y-[-3px] transition-transform ${fullWidth ? 'md:flex-row md:gap-10 md:space-y-0' : ''}`}>

      {/* Content */}
      <div className={`space-y-4 ${fullWidth ? 'md:flex-1' : ''}`}>
        <div className="flex items-start justify-between gap-3">
          <span className={`px-2.5 py-0.5 text-[10px] font-mono font-black uppercase border border-[#18181B] shadow-[1.5px_1.5px_0px_#18181B] ${event.badgeColor}`}>
            {event.type}
          </span>
          <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 border border-[#18181B] bg-[#FEF9C3] text-[#18181B]">
            FREE ENTRY
          </span>
        </div>

        <h3 className={`font-syne font-black text-[#18181B] uppercase leading-tight ${fullWidth ? 'text-2xl sm:text-4xl' : 'text-xl'}`}>
          {event.title}
        </h3>

        <p className="font-sans text-sm text-[#18181B]/80 leading-relaxed font-medium">
          {event.description}
        </p>

        {/* Meta row */}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#18181B]/60">
            <Calendar className="w-3.5 h-3.5 shrink-0 text-[#FF4D00]" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#18181B]/60">
            <Clock className="w-3.5 h-3.5 shrink-0 text-[#FF4D00]" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#18181B]/60">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#FF4D00]" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#18181B]/60">
            <Users className="w-3.5 h-3.5 shrink-0 text-[#FF4D00]" />
            <span>{event.capacity}</span>
          </div>
        </div>
      </div>

      {/* Right column for full-width summit card */}
      <div className={`space-y-4 ${fullWidth ? 'md:w-80 md:shrink-0 md:border-l-2 md:border-[#18181B]/15 md:pl-10' : ''}`}>
        {/* Highlights */}
        <div className="space-y-2 pt-2 border-t-2 border-[#18181B]/10 md:border-t-0 md:pt-0">
          <span className="font-mono text-[10px] font-black uppercase text-[#18181B]/50 tracking-wider block">
            WHAT'S INCLUDED
          </span>
          {event.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4D00] shrink-0 mt-0.5 stroke-[2.5]" />
              <span className="font-sans text-xs text-[#18181B] font-bold leading-snug">{h}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={onRegisterClick}
          className="w-full bg-[#FF4D00] hover:bg-[#18181B] text-white py-3.5 font-mono font-black text-xs uppercase tracking-wider border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] transition-all flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
        >
          <span>JOIN THE COMMUNITY</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};

interface EventsPageProps {
  onRegisterClick: () => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onRegisterClick }) => {
  // Split summit from the other events
  const summitEvent = upcomingEvents.find(e => e.type === 'Summit');
  const hangoutEvents = upcomingEvents.filter(e => e.type !== 'Summit');

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#18181B] font-sans antialiased overflow-x-hidden">

      {/* Sticky nav bar */}
      <div className="border-b-[2.5px] border-[#18181B] bg-white sticky top-0 z-50 shadow-[0_4px_0px_#18181B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono font-black text-xs uppercase tracking-wider text-[#18181B] hover:text-[#FF4D00] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            <span>Back</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white border-2 border-[#18181B] flex items-center justify-center shadow-[2px_2px_0px_#18181B]">
              <span className="font-syne font-black text-xs tracking-tight">
                E<span className="text-[#E02B20] text-base font-black">X</span>
              </span>
            </div>
            <span className="font-syne font-extrabold text-lg tracking-tight text-[#18181B] uppercase">
              EMERGENCE<span className="text-[#E02B20] text-[1.25em] font-black ml-0.5">X</span>
            </span>
          </div>

          <button
            onClick={onRegisterClick}
            className="bg-[#FF4D00] hover:bg-[#18181B] text-white px-4 py-2 font-mono font-black text-xs uppercase tracking-wider border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] transition-all flex items-center gap-1.5"
          >
            <span>JOIN COMMUNITY</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">

        {/* Page hero */}
        <div className="border-[3px] border-[#18181B] bg-white p-6 sm:p-10 shadow-[8px_8px_0px_#18181B] relative overflow-hidden rounded-tr-[32px]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFE600]/30 rounded-bl-full pointer-events-none" />
          <div className="relative z-10 space-y-3 max-w-2xl">
            <span className="inline-block px-3 py-1 bg-[#18181B] text-[#FFE600] font-mono font-black text-[10px] uppercase tracking-widest border border-[#18181B]">
              UPCOMING EVENTS
            </span>
            <h1 className="font-syne font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-[#18181B] leading-tight">
              WHERE THE <br className="hidden sm:inline" />
              <span className="text-[#FF4D00]">SHIFT HAPPENS.</span>
            </h1>
            <p className="font-sans text-sm sm:text-base text-[#18181B]/80 leading-relaxed font-medium max-w-xl">
              Every event in the EmergenceX calendar is built around one idea — the room you're in changes what you think is possible. All events are free. Seats are limited.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs font-black text-[#18181B]/50 uppercase">
              <span>★ {upcomingEvents.length} Events</span>
              <span>★ Ado-Ekiti, Nigeria</span>
              <span>★ 100% Free Entry</span>
            </div>
          </div>
        </div>

        {/* Section label */}
        <div className="flex items-center gap-3 pt-2">
          <span className="w-3.5 h-3.5 bg-[#FF4D00] border-2 border-[#18181B] rotate-45 shrink-0" />
          <h2 className="font-syne font-black text-lg uppercase tracking-tight text-[#18181B]">
            Hangouts & Meetups
          </h2>
          <span className="ml-auto px-2.5 py-0.5 bg-[#FEF9C3] border border-[#18181B] font-mono text-[10px] font-black uppercase">
            {hangoutEvents.length} EVENTS
          </span>
        </div>

        {/* Hangout cards — side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hangoutEvents.map(event => (
            <EventCard key={event.id} event={event} onRegisterClick={onRegisterClick} />
          ))}
        </div>

        {/* Section label for summit */}
        {summitEvent && (
          <>
            <div className="flex items-center gap-3 pt-4">
              <span className="w-3.5 h-3.5 bg-[#FFE600] border-2 border-[#18181B] rotate-45 shrink-0" />
              <h2 className="font-syne font-black text-lg uppercase tracking-tight text-[#18181B]">
                The Main Event
              </h2>
              <span className="ml-auto px-2.5 py-0.5 bg-[#FF4D00] text-white border border-[#18181B] font-mono text-[10px] font-black uppercase shadow-[1.5px_1.5px_0px_#18181B]">
                DATE TBA
              </span>
            </div>

            <EventCard event={summitEvent} onRegisterClick={onRegisterClick} fullWidth />
          </>
        )}

        {/* Bottom CTA */}
        <div className="border-[3px] border-[#18181B] bg-[#FF4D00] text-white p-6 sm:p-8 shadow-[6px_6px_0px_#18181B] flex flex-col md:flex-row items-center justify-between gap-6 rounded-bl-[32px] mt-4">
          <div className="space-y-1 text-center md:text-left">
            <span className="inline-block px-2.5 py-0.5 bg-[#FFE600] text-[#18181B] border border-[#18181B] font-mono text-[10px] font-black uppercase tracking-wider mb-2">
              NEVER MISS AN EVENT
            </span>
            <h3 className="font-syne font-black text-2xl sm:text-3xl uppercase leading-tight">
              JOIN THE COMMUNITY.
            </h3>
            <p className="font-sans text-xs sm:text-sm text-white/90 max-w-md">
              Get notified first when new events drop, seats open, and The Creatives summit date goes live.
            </p>
          </div>
          <button
            onClick={onRegisterClick}
            className="bg-white hover:bg-[#FFE600] text-[#18181B] px-6 py-3.5 font-mono font-black text-xs uppercase tracking-wider border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] shrink-0 transition-all flex items-center gap-2"
          >
            <span>JOIN THE COMMUNITY</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </main>
    </div>
  );
};
