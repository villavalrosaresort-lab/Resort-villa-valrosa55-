import { BedDouble, X } from 'lucide-react';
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1D1004]/72 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#FDF7EC] border border-[#B68022]/35 rounded-xl shadow-2xl my-auto animate-fade-up overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 bg-[#F7E5C6]/75 border-b border-[#B68022]/25">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#422607] text-[#E4B75F] flex items-center justify-center shrink-0 mt-0.5">
              <BedDouble className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#B68022]">
                Alojamento · Villa Valrosa Resort
              </p>
              <h2
                id="room-booking-modal-title"
                className="font-serif text-xl sm:text-2xl font-semibold text-[#422607] mt-0.5"
              >
                Reservar Quarto
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de reserva de quarto"
            className="w-10 h-10 rounded-md flex items-center justify-center text-[#593914] hover:bg-[#422607]/10 hover:text-[#422607] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 max-h-[82vh] overflow-y-auto">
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
