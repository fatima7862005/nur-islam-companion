import { Languages } from "lucide-react";
import { useLanguage, LANG_LABEL, type AppLanguage } from "@/lib/i18n/language";

interface Props {
  className?: string;
  size?: "sm" | "md";
}

const LANGS: AppLanguage[] = ["en", "hi"];

export function LanguageToggle({ className = "", size = "md" }: Props) {
  const { lang, setLang } = useLanguage();
  const pad = size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs";
  return (
    <div className={`glass inline-flex items-center gap-1 rounded-full p-1 ${className}`}>
      <Languages className="ml-2 h-3.5 w-3.5 text-muted-foreground" />
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full font-medium transition-colors ${pad} ${
            lang === l
              ? "bg-gradient-primary text-primary-foreground shadow-glow"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {LANG_LABEL[l]}
        </button>
      ))}
    </div>
  );
}
