
"use client";

export type Language = "si" | "ta" | "en";

export function LanguageSwitcher({
  onChange,
}: {
  onChange: (language: Language) => void;
}) {
  const labels: Record<Language, string> = {
    si: "සිංහල",
    ta: "தமிழ்",
    en: "English",
  };

  const selectLanguage = (
    selectedButton: HTMLButtonElement,
    language: Language
  ) => {
    const container = selectedButton.parentElement;

    container?.querySelectorAll<HTMLButtonElement>("button").forEach((button) => {
      const isSelected = button === selectedButton;

      button.setAttribute("aria-pressed", String(isSelected));

      button.className = `rounded-full px-3 py-2 transition ${
        isSelected
          ? "bg-blue-700 text-white"
          : "text-slate-600 hover:bg-slate-100"
      }`;
    });

    onChange(language);
  };

  return (
    <div
      className="flex items-center rounded-full border border-slate-200 bg-white p-1 text-xs font-semibold shadow-sm"
      aria-label="Choose language"
    >
      {(["si", "ta", "en"] as Language[]).map((item) => (
        <button
          key={item}
          type="button"
          onClick={(event) =>
            selectLanguage(event.currentTarget, item)
          }
          className={`rounded-full px-3 py-2 transition ${
            item === "si"
              ? "bg-blue-700 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
          aria-pressed={item === "si"}
        >
          {labels[item]}
        </button>
      ))}
    </div>
  );
}
