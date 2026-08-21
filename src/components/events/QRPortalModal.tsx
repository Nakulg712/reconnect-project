import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { X, Sparkles, Check, Copy, Compass, MapPin, Calendar, QrCode } from 'lucide-react';
import { Button } from '../common/Button';
import type { Event } from '../../types';

interface QRPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event;
  onCheckInSuccess?: () => void;
}

export const QRPortalModal: React.FC<QRPortalModalProps> = ({
  isOpen,
  onClose,
  event,
  onCheckInSuccess,
}) => {
  const [copied, setCopied] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const joinUrl = `${window.location.origin}/events/${event.id}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y * 0.05);
    setRotateY(x * 0.05);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(joinUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    setTimeout(() => {
      onCheckInSuccess?.();
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with modern dark blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0B0E]/70 backdrop-blur-md"
          />

          {/* Modal Container with 3D perspective */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="relative z-10 w-full max-w-[400px] select-none"
            style={{ perspective: 1000 }}
          >
            {/* Tiltable Holographic Badge Pass */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative rounded-[20px] bg-[#111217] text-white border border-[#23262F] p-6 shadow-2xl transition-transform duration-100 ease-out overflow-hidden"
              style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                boxShadow:
                  '0 25px 60px -15px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
              }}
            >
              {/* Subtle holographic radial highlight */}
              <div
                className="absolute -inset-1 opacity-20 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.4) 0%, transparent 60%)',
                }}
              />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#94A3B8] hover:bg-[#1A1C23] hover:text-white transition-colors cursor-pointer z-20"
                aria-label="Close"
              >
                <X size={16} />
              </button>

              {/* Top Pass Header */}
              <div className="flex items-center gap-2 mb-4 relative z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] live-beacon" />
                  Live Room Pass
                </span>
                <span className="font-mono text-[10px] text-[#64748B]">
                  #{event.id.toUpperCase()}
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-white leading-tight mb-2 relative z-10">
                {event.title}
              </h2>

              <div className="space-y-1 mb-5 font-mono text-xs text-[#94A3B8] relative z-10">
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#F59E0B]" />
                  <span>{event.date} · {event.startTime || event.time}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#F59E0B]" />
                  <span className="truncate">{event.location}</span>
                </div>
              </div>

              {/* QR Code Matrix with Laser Sweep Line */}
              <div className="relative rounded-[14px] bg-white p-5 border border-white/20 shadow-inner flex flex-col items-center justify-center mb-5 overflow-hidden">
                <AnimatePresence mode="wait">
                  {isCheckedIn ? (
                    <motion.div
                      key="checked-in"
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="py-10 flex flex-col items-center text-center text-[#10B981]"
                    >
                      <div className="w-14 h-14 rounded-full bg-[#ECFDF5] flex items-center justify-center mb-2">
                        <Check className="w-7 h-7 text-[#059669]" />
                      </div>
                      <p className="font-display text-xl font-bold text-[#0F172A]">
                        Room Unlocked!
                      </p>
                      <p className="font-mono text-xs text-[#64748B] mt-1">
                        Entering spatial arena...
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="qr-code"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative flex flex-col items-center"
                    >
                      {/* Laser Aperture Line */}
                      <div className="laser-sweep-line pointer-events-none" />

                      <QRCodeSVG
                        value={joinUrl}
                        size={175}
                        level="H"
                        fgColor="#0F172A"
                        bgColor="#FFFFFF"
                      />
                      <p className="font-mono text-[10px] text-[#64748B] mt-3 uppercase tracking-wider font-semibold">
                        Point camera to enter instantly
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 relative z-10">
                <Button
                  variant="accent"
                  fullWidth
                  onClick={handleCheckIn}
                  disabled={isCheckedIn}
                >
                  <Sparkles size={15} />
                  {isCheckedIn ? 'Entered' : 'Simulate Scan & Enter Room'}
                </Button>

                <Button variant="secondary" size="sm" fullWidth onClick={handleCopy}>
                  {copied ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
                  {copied ? 'Room Pass Link Copied!' : 'Copy Room URL'}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
