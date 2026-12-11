import { Copy, Facebook, Mail, MessageCircle, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getToolShareData, getToolShareLinks } from "@/lib/toolSharing";

const ToolShare = ({ pathname }: { pathname: string }) => {
  const data = getToolShareData(pathname);
  if (!data) return null;
  const links = getToolShareLinks(data);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(data.url);
      toast.success("Tool link copied!");
    } catch {
      toast.error("Could not copy the link. Try another sharing option.");
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share(data);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      await copy();
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" aria-label="Share tool" title="Share tool"
          className="pointer-events-auto h-8 shrink-0 gap-1.5 bg-background/95 px-2 sm:px-3 shadow-sm">
          <Share2 className="h-3.5 w-3.5" />
          <span>Share</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={copy}><Copy className="mr-2 h-4 w-4" />Copy link</DropdownMenuItem>
        {typeof navigator.share === "function" && (
          <DropdownMenuItem onClick={nativeShare}><Share2 className="mr-2 h-4 w-4" />More options…</DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild><a href={links.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-4 w-4" />WhatsApp</a></DropdownMenuItem>
        <DropdownMenuItem asChild><a href={links.facebook} target="_blank" rel="noopener noreferrer"><Facebook className="mr-2 h-4 w-4" />Facebook</a></DropdownMenuItem>
        <DropdownMenuItem asChild><a href={links.twitter} target="_blank" rel="noopener noreferrer"><Share2 className="mr-2 h-4 w-4" />X (Twitter)</a></DropdownMenuItem>
        <DropdownMenuItem asChild><a href={links.email}><Mail className="mr-2 h-4 w-4" />Email</a></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ToolShare;