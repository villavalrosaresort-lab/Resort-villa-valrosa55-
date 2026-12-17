import { X } from 'lucide-react';
import { useEffect } from 'react';
import { ResortContactInfo, RoomCategory } from '../types/resort';
import { RoomReservationFormCard } from './RoomReservationFormCard';

interface RoomBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  rooms: RoomCategory[];
  contact: ResortContactInfo;
  preselectedRoomId?: string;
}

export function RoomBookingModal({
  isOpen,
  onClose,
  rooms,
  contact,
  preselectedRoomId,
}: RoomBookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241504]/65 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#FDF9F2] border border-[#3A2309]/15 rounded-xl shadow-2xl my-auto animate-fade-up">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#3A2309]/10">
          <div>
            <p className="text-xs font-medium text-[#B68022]">
              Alojamento · Villa Valrosa Resort
            </p>
            <h2
              id="room-booking-modal-title"
              className="font-serif text-2xl font-semibold text-[#3A2309] mt-0.5"
            >
              Solicitar Reserva de Quarto
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário de reserva"
            className="w-10 h-10 rounded-md flex items-center justify-center text-[#593914] hover:bg-[#F6ECD9] hover:text-[#3A2309] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          <RoomReservationFormCard
            rooms={rooms}
            contact={contact}
            preselectedRoomId={preselectedRoomId}
            onSuccessClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}
