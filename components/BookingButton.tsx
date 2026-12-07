"use client";
import { openBooking } from "./BookingDialog";
import { WaIcon } from "./Icons";

export default function BookingButton({
  service,
  children = "Agendar pelo WhatsApp",
  className = "btn btn-wa",
  iconSize = 18,
}: {
  service?: string;
  children?: React.ReactNode;
  className?: string;
  iconSize?: number;
}) {
  return (
    <button type="button" className={className} onClick={() => openBooking(service)}>
      <WaIcon size={iconSize} /> {children}
    </button>
  );
}
