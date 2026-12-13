import { useDarkMode } from '../hooks/useDarkMode';
import { Moon, Sun } from './icons';

export default function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const label = isDarkMode ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button onClick={toggleDarkMode} className="icon-btn" aria-label={label} title={label}>
      {isDarkMode ? <Sun /> : <Moon />}
    </button>
  );
}
