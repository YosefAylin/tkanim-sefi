import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import InstallPrompt from './InstallPrompt';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="כלי עזר בקרת איכות — דף הבית">
            <span className="brand-mark" aria-hidden="true">ק</span>
            <span>
              <strong>כלי עזר בקרת איכות</strong>
              <small>בקרת איכות בכיס, בשטח</small>
            </span>
          </Link>
          <span className="header-badge">גרסת פיילוט</span>
        </div>
      </header>

      <main className="container main">{children}</main>

      <InstallPrompt />

      <footer className="site-footer">
        <div className="container">
          <p>
            המידע באתר הוא כלי עזר בלבד ואינו מהווה תחליף לתקן הרשמי או לחוות דעת
            מהנדס.
          </p>
        </div>
      </footer>
    </div>
  );
}
