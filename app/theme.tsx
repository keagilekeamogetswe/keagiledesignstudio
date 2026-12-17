"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type ThemePreference = "light" | "dark" | "system";

type ThemeContextValue = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  storageMessage: string;
};

const STORAGE_KEY = "keagile-theme";
const ThemeContext = createContext<ThemeContextValue | null>(null);

const themeSubscribers = new Set<() => void>();

function subscribeToTheme(onChange: () => void) {
  themeSubscribers.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    themeSubscribers.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getStoredPreference(): ThemePreference {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark" || saved === "system") return saved;
  } catch {
    return "light";
  }
  return "light";
}

function getServerPreference(): ThemePreference {
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const storedPreference = useSyncExternalStore(
    subscribeToTheme,
    getStoredPreference,
    getServerPreference,
  );
  const [unpersistedPreference, setUnpersistedPreference] =
    useState<ThemePreference | null>(null);
  const [storageMessage, setStorageMessage] = useState("");
  const preference = unpersistedPreference ?? storedPreference;

  useEffect(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const theme =
        preference === "system"
          ? systemTheme.matches ? "dark" : "light"
          : preference;
      root.dataset.theme = theme;
      root.style.colorScheme = theme;
    };

    applyTheme();
    if (preference !== "system") return;

    systemTheme.addEventListener("change", applyTheme);
    return () => systemTheme.removeEventListener("change", applyTheme);
  }, [preference]);

  function setPreference(next: ThemePreference) {
    setStorageMessage("");
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      setUnpersistedPreference(null);
      themeSubscribers.forEach((onChange) => onChange());
    } catch {
      setUnpersistedPreference(next);
      setStorageMessage("Appearance changed for this visit, but could not be saved.");
    }
  }

  return (
    <ThemeContext.Provider value={{ preference, setPreference, storageMessage }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function AppearanceSettings() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("AppearanceSettings must be used within ThemeProvider.");

  const choices: { value: ThemePreference; label: string; detail: string }[] = [
    { value: "light", label: "Light", detail: "Warm paper and ink" },
    { value: "dark", label: "Dark", detail: "The original studio palette" },
    { value: "system", label: "System", detail: "Follow your device setting" },
  ];

  return (
    <section aria-labelledby="appearance-heading" className="max-w-2xl">
      <p className="studio-kicker">Settings</p>
      <h3 id="appearance-heading" className="mt-4 text-3xl tracking-tight sm:text-4xl">
        Appearance
      </h3>
      <p className="mt-3 max-w-lg text-sm leading-relaxed opacity-75">
        Choose how the studio looks on this device. Your selection is remembered
        for your next visit.
      </p>
      <fieldset className="mt-8">
        <legend className="mb-3 text-xs font-medium uppercase tracking-[.16em] opacity-70">
          Color theme
        </legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {choices.map(({ value, label, detail }) => (
            <label
              key={value}
              className="flex min-h-24 cursor-pointer items-start gap-3 rounded-xl border border-current/20 p-4 transition-colors hover:bg-black/5"
            >
              <input
                type="radio"
                name="appearance"
                value={value}
                checked={context.preference === value}
                onChange={() => context.setPreference(value)}
                className="mt-1 accent-[#8d7048]"
              />
              <span>
                <span className="block font-medium">{label}</span>
                <span className="mt-1 block text-xs opacity-70">{detail}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {context.storageMessage && (
        <p role="status" className="mt-4 text-sm">
          {context.storageMessage}
        </p>
      )}
    </section>
  );
}
