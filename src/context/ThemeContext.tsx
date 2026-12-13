import React, { createContext, useContext, useState, useEffect } from 'react';

export type ColorThemeId = 'indigo-sky' | 'warm-amber' | 'sage-mint' | 'silver-ice' | 'rose-champagne';

export interface ColorTheme {
  id: ColorThemeId;
  name: string;
  tagline: string;
  primary: string; // Primary accent
  primaryHover: string;
  secondary: string; // Complementary accent
  accent: string;
  gradientText: string;
  gradientBg: string;
  glowColor: string;
  glowRgb: string;
  bgDark: string;
  cardBg: string;
  cardBorder: string;
  borderHover: string;
  badgeBg: string;
  buttonGradient: string;
}

export const COLOR_THEMES: Record<ColorThemeId, ColorTheme> = {
  'indigo-sky': {
    id: 'indigo-sky',
    name: 'Indigo & Sky',
    tagline: 'Refined Royal Indigo & Crisp Sky Blue',
    primary: '#6366f1',
    primaryHover: '#4f46e5',
    secondary: '#38bdf8',
    accent: '#818cf8',
    gradientText: 'from-white via-indigo-200 to-sky-300',
    gradientBg: 'from-indigo-600 to-sky-500',
    glowColor: '#6366f1',
    glowRgb: '99, 102, 241',
    bgDark: '#0a0b10',
    cardBg: 'rgba(18, 20, 30, 0.75)',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'hover:border-indigo-500/40',
    badgeBg: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-200',
    buttonGradient: 'linear-gradient(135deg, #6366f1 0%, #38bdf8 100%)',
  },
  'warm-amber': {
    id: 'warm-amber',
    name: 'Obsidian & Amber',
    tagline: 'Warm Charcoal & Champagne Gold',
    primary: '#f59e0b',
    primaryHover: '#d97706',
    secondary: '#fbbf24',
    accent: '#fb923c',
    gradientText: 'from-white via-amber-100 to-amber-300',
    gradientBg: 'from-amber-500 to-orange-500',
    glowColor: '#f59e0b',
    glowRgb: '245, 158, 11',
    bgDark: '#0c0b0a',
    cardBg: 'rgba(22, 20, 18, 0.75)',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'hover:border-amber-500/40',
    badgeBg: 'bg-amber-500/10 border-amber-500/25 text-amber-200',
    buttonGradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
  },
  'sage-mint': {
    id: 'sage-mint',
    name: 'Emerald & Mint',
    tagline: 'Botanical Jade & Cool Mint',
    primary: '#10b981',
    primaryHover: '#059669',
    secondary: '#34d399',
    accent: '#2dd4bf',
    gradientText: 'from-white via-emerald-100 to-teal-300',
    gradientBg: 'from-emerald-600 to-teal-500',
    glowColor: '#10b981',
    glowRgb: '16, 185, 129',
    bgDark: '#070e0c',
    cardBg: 'rgba(14, 24, 21, 0.75)',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'hover:border-emerald-500/40',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200',
    buttonGradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
  },
  'silver-ice': {
    id: 'silver-ice',
    name: 'Monolith & Ice',
    tagline: 'Minimalist Titanium & Crisp Ice Blue',
    primary: '#38bdf8',
    primaryHover: '#0284c7',
    secondary: '#94a3b8',
    accent: '#cbd5e1',
    gradientText: 'from-white via-slate-100 to-sky-200',
    gradientBg: 'from-slate-700 to-sky-600',
    glowColor: '#38bdf8',
    glowRgb: '56, 189, 248',
    bgDark: '#090b10',
    cardBg: 'rgba(17, 20, 28, 0.75)',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'hover:border-sky-500/40',
    badgeBg: 'bg-sky-500/10 border-sky-500/25 text-sky-200',
    buttonGradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
  },
  'rose-champagne': {
    id: 'rose-champagne',
    name: 'Velvet Rose',
    tagline: 'Muted Rose & Subtle Peach',
    primary: '#f43f5e',
    primaryHover: '#e11d48',
    secondary: '#fb7185',
    accent: '#fda4af',
    gradientText: 'from-white via-rose-100 to-pink-300',
    gradientBg: 'from-rose-500 to-pink-600',
    glowColor: '#f43f5e',
    glowRgb: '244, 63, 94',
    bgDark: '#0e090d',
    cardBg: 'rgba(24, 16, 22, 0.75)',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'hover:border-rose-500/40',
    badgeBg: 'bg-rose-500/10 border-rose-500/25 text-rose-200',
    buttonGradient: 'linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)',
  },
};

interface ThemeContextType {
  currentTheme: ColorTheme;
  themeId: ColorThemeId;
  setThemeId: (id: ColorThemeId) => void;
  motionIntensity: 'high' | 'gentle' | 'off';
  setMotionIntensity: (intensity: 'high' | 'gentle' | 'off') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeId] = useState<ColorThemeId>('indigo-sky');
  const [motionIntensity, setMotionIntensity] = useState<'high' | 'gentle' | 'off'>('high');

  const currentTheme = COLOR_THEMES[themeId] || COLOR_THEMES['indigo-sky'];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', currentTheme.primary);
    root.style.setProperty('--theme-secondary', currentTheme.secondary);
    root.style.setProperty('--theme-accent', currentTheme.accent);
    root.style.setProperty('--theme-glow-rgb', currentTheme.glowRgb);
    root.style.setProperty('--theme-bg-dark', currentTheme.bgDark);
    root.style.setProperty('--theme-card-bg', currentTheme.cardBg);
    document.body.style.backgroundColor = currentTheme.bgDark;
  }, [currentTheme]);

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        themeId,
        setThemeId,
        motionIntensity,
        setMotionIntensity,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
