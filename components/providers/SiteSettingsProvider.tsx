"use client";
import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { SiteSettings, Category } from "@/types";
import { siteSettings as fallbackSettings, mergeSiteSettings } from "@/lib/settings";
import { categories as fallbackCategories } from "@/lib/dummy-data";

interface SiteContextValue {
  settings: SiteSettings;
  categories: Category[];
  setSettings: (next: SiteSettings) => void;
  refreshSettings: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue>({
  settings: fallbackSettings,
  categories: fallbackCategories,
  setSettings: () => {},
  refreshSettings: async () => {},
});

export function SiteSettingsProvider({
  initialSettings,
  initialCategories,
  children,
}: {
  initialSettings: SiteSettings;
  initialCategories: Category[];
  children: React.ReactNode;
}) {
  const [settings, setSettingsState] = useState<SiteSettings>(() =>
    mergeSiteSettings(initialSettings)
  );
  const [categories] = useState<Category[]>(
    initialCategories.length > 0 ? initialCategories : fallbackCategories
  );

  const setSettings = useCallback((next: SiteSettings) => {
    setSettingsState(mergeSiteSettings(next));
  }, []);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/settings", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as Partial<SiteSettings>;
        setSettingsState(mergeSiteSettings(data));
      }
    } catch {
      // keep current settings on transient network error
    }
  }, []);

  useEffect(() => {
    const onUpdated = () => {
      void refreshSettings();
    };
    window.addEventListener("payungjati_settings_updated", onUpdated);
    return () => window.removeEventListener("payungjati_settings_updated", onUpdated);
  }, [refreshSettings]);

  return (
    <SiteContext.Provider value={{ settings, categories, setSettings, refreshSettings }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteContext);
}
