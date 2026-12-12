import { lazy, Suspense, useState, type ReactElement } from "react";
import { Copy, Check, QrCode, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { DONATION_RECIPIENT, DONATION_OPTIONS } from "@/lib/donation";

const DonationQRCode = lazy(() => import("qrcode.react").then((module) => ({ default: module.QRCodeSVG })));

interface DonationDialogProps {
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
}

const DonationDialog = ({ trigger, open: controlledOpen, onOpenChange, hideTrigger = false }: DonationDialogProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (value: boolean) => {
    setInternalOpen(value);
    onOpenChange?.(value);
  };
  const [copied, setCopied] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(DONATION_OPTIONS[0].id);
  const selected = DONATION_OPTIONS.find((option) => option.id === selectedId) ?? DONATION_OPTIONS[0];
  const { toast } = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(selected.id);
      setCopied(true);
      toast({ title: "UPI ID copied" });
    } catch {
      toast({ title: "Could not copy", description: "Select and copy the UPI ID below.", variant: "destructive" });
    }
  };
  return <Dialog open={open} onOpenChange={(value) => { setOpen(value); setCopied(false); }}>
    {!hideTrigger && <DialogTrigger asChild>{trigger ?? <Button size="sm" className="h-8 rounded-md px-3 text-xs"><QrCode />UPI / QR Donate</Button>}</DialogTrigger>}
    <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-lg p-5">
      <DialogHeader><DialogTitle>Support Docunova</DialogTitle><DialogDescription>Optional donation via UPI. Choose any amount.</DialogDescription></DialogHeader>
      {DONATION_OPTIONS.length > 1 && <div className="grid grid-cols-2 gap-2" role="group" aria-label="Donation UPI options">
        {DONATION_OPTIONS.map((option) => <Button key={option.id} variant={selectedId === option.id ? "default" : "outline"} aria-pressed={selectedId === option.id} onClick={() => { setSelectedId(option.id); setCopied(false); }}>{option.label}</Button>)}
      </div>}
      <div className="mx-auto aspect-square w-full max-w-64 rounded-lg bg-background p-3 ring-1 ring-border">{open && <Suspense fallback={<p role="status" className="flex h-full items-center justify-center text-sm text-muted-foreground">Loading QR code…</p>}><DonationQRCode value={selected.link} size={232} level="M" marginSize={2} bgColor="#ffffff" fgColor="#000000" title={`Scan with a UPI app to donate to ${selected.id}`} className="h-auto w-full rounded-md" /></Suspense>}</div>
      <div className="text-center"><p className="text-sm font-medium">{DONATION_RECIPIENT}</p><div className="mt-2 flex items-center justify-center gap-2"><span className="select-all font-mono text-sm">{selected.id}</span><Button size="icon-sm" variant="ghost" aria-label="Copy donation UPI ID" title="Copy UPI ID" onClick={copy}>{copied ? <Check /> : <Copy />}</Button></div></div>
      <Button asChild className="rounded-lg"><a href={selected.link}><Smartphone />Open UPI app</a></Button>
      <p className="text-xs leading-relaxed text-muted-foreground">Scan with a UPI app or use the link on your phone. Confirm the recipient in your payment app before paying. Donations do not purchase a plan; this site does not automatically confirm payments.</p>
    </DialogContent>
  </Dialog>;
};
export default DonationDialog;