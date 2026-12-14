import { useState } from 'react';
import { SERVICE_OPTIONS } from './data';
import { Header, Footer } from './components/layout';
import { BookingModal, PrivacyModal } from './components/modals';
import {
  About,
  BookingSection,
  Contacts,
  Doctors,
  FinalCta,
  Gallery,
  Hero,
  Reviews,
  Services,
} from './components/sections';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string>(SERVICE_OPTIONS[0]);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  /** Opens the booking modal, optionally preselecting a service. */
  const openBooking = (service: string = SERVICE_OPTIONS[0]) => {
    setBookingService(service);
    setBookingOpen(true);
  };

  return (
    <>
      <Header onBook={openBooking} />

      <main>
        <Hero onBook={openBooking} />
        <About onBook={openBooking} />
        <Services onBook={openBooking} />
        <Doctors onBook={openBooking} />
        <Gallery />
        <Reviews />
        <FinalCta onBook={openBooking} />
        <BookingSection />
        <Contacts onBook={openBooking} />
      </main>

      <Footer onBook={openBooking} onPrivacy={() => setPrivacyOpen(true)} />

      <BookingModal
        open={bookingOpen}
        service={bookingService}
        onClose={() => setBookingOpen(false)}
      />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
