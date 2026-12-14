import React, { useState } from 'react';
import { X, ArrowRight, Check, Loader2 } from 'lucide-react';

const WHATSAPP_LINK = (import.meta as { env?: { VITE_WHATSAPP_LINK?: string } }).env?.VITE_WHATSAPP_LINK || 'https://chat.whatsapp.com/CdA4l9TXop2CwZkivvwJyq';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier?: unknown; // kept for interface compatibility, unused
}

type Step = 'form' | 'loading' | 'success' | 'error';

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<Step>('form');
  const [errorMsg, setErrorMsg] = useState('');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [discipline, setDiscipline] = useState('Design & Branding');

  const handleClose = () => {
    // Reset on close so the form is fresh next time
    setStep('form');
    setFullName('');
    setEmail('');
    setPhone('');
    setDiscipline('Design & Branding');
    setErrorMsg('');
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, discipline }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
        setStep('error');
        return;
      }

      setStep('success');
    } catch {
      setErrorMsg('Could not connect. Check your internet and try again.');
      setStep('error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#FAF6EE] border-[3px] border-[#18181B] shadow-[8px_8px_0px_#18181B] overflow-hidden max-h-[90vh] overflow-y-auto">

        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 bg-white border-2 border-[#18181B] flex items-center justify-center hover:bg-[#FF4D00] hover:text-white transition-colors z-10 shadow-[2px_2px_0px_#18181B]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ── FORM STATE ── */}
        {(step === 'form' || step === 'loading') && (
          <div>
            {/* Header */}
            <div className="bg-[#FF4D00] px-6 py-6 border-b-[3px] border-[#18181B]">
              <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#FFE600]">
                EMERGENCEX COMMUNITY
              </span>
              <h2 className="font-syne font-black text-2xl text-white uppercase mt-1 leading-tight">
                JOIN THE COMMUNITY
              </h2>
              <p className="font-sans text-xs text-white/80 mt-1 font-medium">
                Free entry. First to know when events drop.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block font-mono text-[10px] font-black uppercase text-[#18181B]/60 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Oluwaseun Adeleke"
                  className="w-full px-4 py-3 bg-white border-2 border-[#18181B] font-sans text-sm text-[#18181B] placeholder:text-[#18181B]/30 focus:outline-none focus:border-[#FF4D00] shadow-[2px_2px_0px_#18181B]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] font-black uppercase text-[#18181B]/60 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="seun@studio.ng"
                  className="w-full px-4 py-3 bg-white border-2 border-[#18181B] font-sans text-sm text-[#18181B] placeholder:text-[#18181B]/30 focus:outline-none focus:border-[#FF4D00] shadow-[2px_2px_0px_#18181B]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] font-black uppercase text-[#18181B]/60 mb-1.5">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full px-4 py-3 bg-white border-2 border-[#18181B] font-sans text-sm text-[#18181B] placeholder:text-[#18181B]/30 focus:outline-none focus:border-[#FF4D00] shadow-[2px_2px_0px_#18181B]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] font-black uppercase text-[#18181B]/60 mb-1.5">
                  What do you do?
                </label>
                <select
                  value={discipline}
                  onChange={e => setDiscipline(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-[#18181B] font-sans text-sm text-[#18181B] focus:outline-none focus:border-[#FF4D00] shadow-[2px_2px_0px_#18181B]"
                >
                  <option>Design & Branding</option>
                  <option>Photography & Videography</option>
                  <option>Web Development</option>
                  <option>Storytelling & Copywriting</option>
                  <option>Content Creation</option>
                  <option>Creative Entrepreneur</option>
                  <option>Other</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={step === 'loading'}
                className="w-full bg-[#18181B] hover:bg-[#FF4D00] disabled:opacity-60 text-white py-4 font-mono font-black text-xs uppercase tracking-wider border-2 border-[#18181B] shadow-[4px_4px_0px_#FF4D00] transition-all flex items-center justify-center gap-2 mt-2"
              >
                {step === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>JOINING...</span>
                  </>
                ) : (
                  <>
                    <span>JOIN THE COMMUNITY</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </>
                )}
              </button>

              <p className="text-center font-mono text-[10px] text-[#18181B]/40 font-bold">
                100% FREE • NO SPAM • ADO-EKITI
              </p>
            </form>
          </div>
        )}

        {/* ── SUCCESS STATE ── */}
        {step === 'success' && (
          <div className="p-8 text-center space-y-6">
            {/* Check badge */}
            <div className="w-16 h-16 bg-[#FF4D00] border-[3px] border-[#18181B] flex items-center justify-center mx-auto shadow-[4px_4px_0px_#18181B]">
              <Check className="w-8 h-8 text-white stroke-[3]" />
            </div>

            <div className="space-y-2">
              <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#FF4D00]">
                YOU'RE IN
              </span>
              <h3 className="font-syne font-black text-2xl text-[#18181B] uppercase leading-tight">
                Welcome to the community,<br />
                {fullName.split(' ')[0]}.
              </h3>
              <p className="font-sans text-sm text-[#18181B]/70 font-medium leading-relaxed max-w-xs mx-auto">
                Check your email for a welcome message. Now join the WhatsApp community to stay in the loop on events and dates.
              </p>
            </div>

            {/* WhatsApp CTA — primary action */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#1ebe59] text-white py-4 font-mono font-black text-xs uppercase tracking-wider border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] transition-all flex items-center justify-center gap-2"
            >
              {/* WhatsApp icon inline */}
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>JOIN WHATSAPP COMMUNITY</span>
            </a>

            <button
              onClick={handleClose}
              className="w-full bg-white hover:bg-[#FEF9C3] text-[#18181B] py-3 font-mono font-black text-xs uppercase tracking-wider border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] transition-colors"
            >
              DONE
            </button>
          </div>
        )}

        {/* ── ERROR STATE ── */}
        {step === 'error' && (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 bg-[#FFF1F2] border-[3px] border-[#18181B] flex items-center justify-center mx-auto shadow-[4px_4px_0px_#18181B]">
              <X className="w-8 h-8 text-[#FF4D00] stroke-[3]" />
            </div>
            <div className="space-y-2">
              <h3 className="font-syne font-black text-xl text-[#18181B] uppercase">Something went wrong</h3>
              <p className="font-sans text-sm text-[#18181B]/70">{errorMsg}</p>
            </div>
            <button
              onClick={() => setStep('form')}
              className="w-full bg-[#FF4D00] hover:bg-[#18181B] text-white py-3.5 font-mono font-black text-xs uppercase tracking-wider border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] transition-all"
            >
              TRY AGAIN
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
