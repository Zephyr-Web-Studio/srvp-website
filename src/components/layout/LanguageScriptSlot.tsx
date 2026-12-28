import { Globe } from "lucide-react";

interface LanguageScriptSlotProps {
  variant: "header" | "mobile";
}

/**
 * Reserved mount slot for the owner's drop-in language-switcher web script.
 * See docs/LANGUAGE_SCRIPT_INTEGRATION.md and docs/DECISIONS.md (D-03).
 */
export function LanguageScriptSlot({ variant }: LanguageScriptSlotProps) {
  if (variant === "mobile") {
    return (
      <div
        data-language-hook="mobile"
        className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-primary"
      >
        <span className="inline-flex items-center gap-2 font-medium">
          <Globe className="h-4 w-4 text-accent-hover" aria-hidden="true" />
          Language (EN / ಕನ್ನಡ)
        </span>
        <span className="text-xs font-medium text-muted">Script slot ready</span>
      </div>
    );
  }

  return (
    <div
      id="language-switcher-slot"
      data-language-hook="desktop"
      className="inline-flex min-h-[28px] items-center gap-1.5 rounded border border-white/20 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-white/90"
      title="Reserved mount point for the owner's drop-in English / Kannada translation script"
    >
      <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span>EN / ಕನ್ನಡ</span>
    </div>
  );
}
