
import { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../Cofig/Config';
import '../Stalyes/Header.css';

const translations = {
  en: {
    home: 'Home',
    practice: 'Practice',
    study: 'Study',
    about: 'About',
    login: 'Log in',
    start: 'Start Practicing',
    slogan: 'LEARN · PRACTICE · SUCCEED',
    select: 'Select language',
    open: 'Open menu',
    close: 'Close menu',
    logout: 'Sign Out',
  },
  es: {
    home: 'Inicio',
    practice: 'Practicar',
    study: 'Estudiar',
    about: 'Nosotros',
    login: 'Iniciar sesión',
    start: 'Empezar a practicar',
    slogan: 'APRENDE · PRACTICA · LOGRA',
    select: 'Seleccionar idioma',
    open: 'Abrir menú',
    close: 'Cerrar menú',
    logout: 'Cerrar sesión',
  },
  hi: {
    home: 'होम',
    practice: 'अभ्यास',
    study: 'पढ़ाई',
    about: 'हमारे बारे में',
    login: 'लॉग इन करें',
    start: 'अभ्यास शुरू करें',
    slogan: 'सीखें · अभ्यास करें · सफल हों',
    select: 'भाषा चुनें',
    open: 'मेनू खोलें',
    close: 'मेनू बंद करें',
    logout: 'लॉग आउट',
  },
  fr: {
    home: 'Accueil',
    practice: 'Pratiquer',
    study: 'Étudier',
    about: 'À propos',
    login: 'Se connecter',
    start: 'Commencer',
    slogan: 'APPRENDRE · PRATIQUER · RÉUSSIR',
    select: 'Choisir la langue',
    open: 'Ouvrir le menu',
    close: 'Fermer le menu',
    logout: 'Déconnexion',
  },
  ar: {
    home: 'الرئيسية',
    practice: 'تدرّب',
    study: 'ادرس',
    about: 'من نحن',
    login: 'تسجيل الدخول',
    start: 'ابدأ التدريب',
    slogan: 'تعلّم · تدرّب · انجح',
    select: 'اختر اللغة',
    open: 'افتح القائمة',
    close: 'أغلق القائمة',
    logout: 'تسجيل الخروج',
  },
  ht: {
    home: 'Akèy',
    practice: 'Pratike',
    study: 'Etidye',
    about: 'Sou nou',
    login: 'Konekte',
    start: 'Kòmanse pratike',
    slogan: 'APRANN · PRATIKE · REYISI',
    select: 'Chwazi lang',
    open: 'Louvri meni an',
    close: 'Fèmen meni an',
    logout: 'Dekonekte',
  },
};

const sections = [
  { name: 'home', path: '/' },
  { name: 'practice', path: '/practice' },
  { name: 'study', path: '/study' },
  { name: 'about', path: '/about' },
];

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem('language');
    return translations[saved] ? saved : 'en';
  } catch {
    return 'en';
  }
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState(getSavedLanguage);

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const navigate = useNavigate();
  const t = translations[language];

  // Detectar el usuario conectado en Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setAuthLoading(false);
      },
      (error) => {
        console.error('Firebase authentication error:', error);
        setUser(null);
        setAuthLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Cerrar sesión
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  // Guardar idioma y configurar dirección
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir =
      language === 'ar' ? 'rtl' : 'ltr';

    try {
      localStorage.setItem('language', language);
    } catch {
      console.error('No se pudo guardar el idioma');
    }
  }, [language]);

  // Cerrar menú con Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Acciones dinámicas según el estado de Firebase
  const actions = (
    <>
      {!authLoading && (
        user ? (
          <>
            <Link
              to="/dashboard"
              className="user-name-link"
              onClick={() => setMenuOpen(false)}
              title={user.displayName || user.email}
            >
              {user.displayName || user.email}
            </Link>

            <button
              type="button"
              className="logout-link"
              onClick={handleLogout}
            >
              {t.logout}
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="login-link"
            onClick={() => setMenuOpen(false)}
          >
            {t.login}
          </Link>
        )
      )}

      <Link
        to="/practice"
        className="btn-start"
        onClick={() => setMenuOpen(false)}
      >
        {t.start}
      </Link>
    </>
  );

  return (
    <header className="header">
      <div className="header-container">

        {/* LOGO */}
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <div className="brand-icon">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                d="M5 12C12 9 18 11 24 15V40C18 36 12 34 5 37V12Z"
                fill="#FFFFFF"
              />

              <path
                d="M43 12C36 9 30 11 24 15V40C30 36 36 34 43 37V12Z"
                fill="#E9EEF5"
              />

              <path
                d="M24 15V40"
                stroke="#D52B35"
                strokeWidth="2"
              />

              <path
                d="M11 20L17 22M11 26L17 28M31 22L37 20M31 28L37 26"
                stroke="#142D50"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <path
                d="M24 3L26 8L31 8L27 11L29 16L24 13L19 16L21 11L17 8L22 8L24 3Z"
                fill="#F5B942"
              />
            </svg>
          </div>

          <div className="brand-info">
            <span className="brand-name" dir="ltr">
              Citizen<span>Test</span>
            </span>

            <span className="brand-slogan">
              {t.slogan}
            </span>
          </div>
        </Link>

        {/* NAVEGACIÓN */}
        <nav
          id="main-navigation"
          className={`nav ${menuOpen ? 'nav-open' : ''}`}
        >
          {sections.map((section) => (
            <NavLink
              key={section.name}
              to={section.path}
              end={section.path === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {t[section.name]}
            </NavLink>
          ))}

          <div className="mobile-actions">
            {actions}
          </div>
        </nav>

        {/* ACCIONES */}
        <div className="header-actions">

          {/* IDIOMAS */}
          <div className="language-box">
            <span className="language-icon" aria-hidden="true">
              ◎
            </span>

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label={t.select}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="hi">हिन्दी</option>
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
              <option value="ht">Kreyòl</option>
            </select>
          </div>

          {/* BOTONES DESKTOP */}
          <div className="desktop-actions">
            {actions}
          </div>

          {/* MENÚ MÓVIL */}
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? t.close : t.open}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {[1, 2, 3].map((number) => (
              <span
                key={number}
                className={`line line-${number} ${
                  menuOpen ? 'open' : ''
                }`}
              />
            ))}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
