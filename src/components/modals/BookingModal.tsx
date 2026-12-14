import { BookingForm } from '../booking/BookingForm';
import { Modal } from '../ui';

interface BookingModalProps {
  open: boolean;
  service: string;
  onClose: () => void;
}

export function BookingModal({ open, service, onClose }: BookingModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Запись на консультацию">
      {/* Key remounts the form so a newly preselected service is applied. */}
      <BookingForm key={service} initialService={service} variant="modal" />
    </Modal>
  );
}
