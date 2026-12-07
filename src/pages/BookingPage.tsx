import { PageRoute } from '../data/garageData';
import { PageBanner } from '../components/PageBanner';
import { BookingAndContactSection } from '../components/BookingAndContactSection';

interface BookingPageProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function BookingPage({
  selectedService,
  onServiceChange,
  onNavigate,
}: BookingPageProps) {
  return (
    <>
      <PageBanner
        kicker="Appointment Booking · Service Scheduling"
        title="Book a Car Service Appointment"
        subtitle="Select your required service, preferred date, and vehicle details below. You can also send your booking summary directly via WhatsApp."
        currentLabel="Book a Service"
        onNavigate={onNavigate}
      />

      <BookingAndContactSection
        selectedService={selectedService}
        onServiceChange={onServiceChange}
      />
    </>
  );
}
