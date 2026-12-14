import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PicassoNavbar } from './components/PicassoNavbar';
import { PicassoHero } from './components/PicassoHero';
import { PicassoTicker } from './components/PicassoTicker';
import { PreEventHangout } from './components/PreEventHangout';
import { PicassoManifesto } from './components/PicassoManifesto';
import { PicassoWorkspaces } from './components/PicassoWorkspaces';
import { PicassoWhyAttend } from './components/PicassoWhyAttend';
import { PicassoFaculty } from './components/PicassoFaculty';
import { PicassoTicketCanvas } from './components/PicassoTicketCanvas';
import { PicassoFooter } from './components/PicassoFooter';
import { EventsPage } from './components/EventsPage';
import { RegistrationModal } from './components/RegistrationModal';
import { PartnerModal } from './components/PartnerModal';
import { TicketTier } from './types';
import { ticketTiers, eventConfig } from './data/summitData';

function HomePage({
  onRegisterClick,
  onPartnerClick,
}: {
  onRegisterClick: (tier?: TicketTier) => void;
  onPartnerClick: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#18181B] selection:bg-[#C94A29] selection:text-white font-sans antialiased overflow-x-hidden">
      <PicassoNavbar
        onRegisterClick={() => onRegisterClick()}
        onPartnerClick={onPartnerClick}
      />

      <main>
        <PicassoHero onRegisterClick={() => onRegisterClick()} />
        <PicassoTicker />
        {/* <PreEventHangout onRegisterClick={() => onRegisterClick()} /> */}
        <PicassoManifesto onRegisterClick={() => onRegisterClick()} />
        <PicassoWorkspaces />
        <PicassoWhyAttend onRegisterClick={() => onRegisterClick()} />
        {/* <PicassoFaculty /> */}
        <PicassoTicketCanvas onRegisterClick={() => onRegisterClick()} />
      </main>

      <PicassoFooter />
    </div>
  );
}

export function App() {
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(null);

  const handleOpenRegistration = (tier?: TicketTier) => {
    if (eventConfig.registrationUrl.startsWith('http')) {
      window.open(eventConfig.registrationUrl, '_blank');
      return;
    }
    setSelectedTier(tier || ticketTiers[0]);
    setIsRegisterModalOpen(true);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onRegisterClick={handleOpenRegistration}
              onPartnerClick={() => setIsPartnerModalOpen(true)}
            />
          }
        />
        <Route
          path="/events"
          element={<EventsPage onRegisterClick={() => handleOpenRegistration()} />}
        />
      </Routes>

      <RegistrationModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        selectedTier={selectedTier}
      />
      <PartnerModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
      />
    </BrowserRouter>
  );
}

export default App;
