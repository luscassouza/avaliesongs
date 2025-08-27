import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import Link from 'next/link';

interface DialogLimiteProps {
  open: boolean;
  onClose: () => void;
}

export default function DialogLimite({ open, onClose }: DialogLimiteProps) {
  return (
    <Dialog open={open} onOpenChange={v => { if (!v) onClose(); }}>
      <DialogContent className="bg-black rounded-2xl p-8 max-w-xs flex flex-col items-center text-center">
        {/* Ilustração do troféu e pessoa */}
        <div className="mb-4">
          <Image src="/limite.png" width={140} height={120} alt="Troféu" />
        </div>
        <div className="text-[#1ED760] text-xl font-bold mb-2">Limite diário atingido!</div>
        <div className="text-white text-base mb-4">Precisa sacar seu saldo hoje?</div>
        <Link
        href={"/registrar"}
          className="bg-white text-black font-bold rounded-full px-8 py-2 mb-2 w-full"
          
        >
          SAQUE AGORA
        </Link>
        <div className="text-white text-xs opacity-80">Ou espere 24h para continuar avaliando.</div>
      </DialogContent>
    </Dialog>
  );
} 