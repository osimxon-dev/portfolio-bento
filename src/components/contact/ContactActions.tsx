import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { profile } from "../../data/portfolio";
import { copyText } from "../../lib/clipboard";
import { useToast } from "../toast-context";
import { AnchorButton, Button } from "../ui/Button";

/** Primary "Copy email" and secondary "Download CV" — used on Home, About and Contact. */
export function ContactActions({ className = "" }: { className?: string }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (await copyText(profile.email)) {
      setCopied(true);
      toast(`Copied ${profile.email}`);
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      toast(`Email: ${profile.email}`);
    }
  };

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Button onClick={handleCopy}>
        {copied ? <Check className="size-4" strokeWidth={1.5} /> : <Copy className="size-4" strokeWidth={1.5} />}
        {copied ? "Email copied" : "Copy email"}
      </Button>
      <AnchorButton variant="secondary" href={profile.cvUrl} download>
        <Download className="size-4 text-fg-2" strokeWidth={1.5} />
        Download CV
      </AnchorButton>
    </div>
  );
}
