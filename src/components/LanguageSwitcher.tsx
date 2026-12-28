import { Check, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Lang } from "@/i18n/translations";

const options: { value: Lang; code: string; label: string }[] = [
  { value: "es", code: "ES", label: "Español" },
  { value: "en", code: "US", label: "Inglés" },
];

const LanguageSwitcher = ({ className = "" }: { className?: string }) => {
  const { lang, setLang } = useLanguage();
  const current = options.find((o) => o.value === lang) ?? options[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Select language"
        className={`flex items-center gap-2 text-sm tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors duration-300 border border-border/60 hover:border-primary px-3 py-1 focus:outline-none ${className}`}
      >
        <span className="inline-flex items-center justify-center rounded-sm bg-primary/15 px-1.5 py-0.5 text-[0.65rem] font-semibold leading-none text-primary">
          {current.code}
        </span>
        <span>{current.value.toUpperCase()}</span>
        <ChevronDown className="w-3.5 h-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[10rem]">
        {options.map((o) => (
          <DropdownMenuItem
            key={o.value}
            onClick={() => setLang(o.value)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <span className="inline-flex items-center justify-center rounded-sm bg-primary/15 px-1.5 py-0.5 text-[0.65rem] font-semibold leading-none text-primary">
              {o.code}
            </span>
            <span className="flex-1">{o.label}</span>
            {lang === o.value && <Check className="w-4 h-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
