import { Link, useLocation } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const AIChatWidget = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/assistant")) return null;

  return (
    <Button
      asChild
      className="fixed bottom-6 right-6 h-12 rounded-full shadow-lg z-40 px-4 gap-2"
      aria-label="Open Docunova AI Assistant"
    >
      <Link to="/assistant">
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline text-sm font-medium">Ask Assistant</span>
      </Link>
    </Button>
  );
};

export default AIChatWidget;
