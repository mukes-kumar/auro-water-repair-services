import {Moon, Sun} from 'lucide-react';
import {useTheme} from './ThemeProvider';

export function ThemeToggle({className = ''}: {className?: string}) {
  const {theme, toggleTheme} = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#c6dce6] hover:bg-[#f2f8fa] hover:text-[#082036] dark:border-[#1a3b59] dark:bg-[#0d2740] dark:text-[#b0c8d9] dark:hover:border-[#2a5c80] dark:hover:text-white ${className}`}
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" aria-hidden="true" /> : <Moon className="h-[18px] w-[18px]" aria-hidden="true" />}
    </button>
  );
}
