import React, { useState, useEffect, useCallback } from "react";
import { Menu } from "@headlessui/react";
import { X, Menu as MenuIcon, Languages } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth, signInHref } from "@/context/AuthContext";

const NAV_ITEMS = [
  { label: "Journals", target: "journals" },
  { label: "Articles", target: "articles" },
  { label: "Explorer", target: "journalexplorer" },
  { label: "About", target: "about" },
  { label: "FAQ", target: "faq" },
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "zu", label: "Zulu" },
  { code: "pt", label: "Portuguese" },
  { code: "fr", label: "French" },
  { code: "sw", label: "Swahili" },
  { code: "ha", label: "Hausa" },
  { code: "es", label: "Spanish" },
];

const Navbar: React.FC = () => {
  const [, setLanguage] = useState<string>("EN");
  const [atTop, setAtTop] = useState<boolean>(true);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [prevScrollPos, setPrevScrollPos] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate()
  const { user, isAuthenticated, signOut } = useAuth();

  const handleScroll = useCallback(() => {
    const currentScrollPos = window.pageYOffset;
    setIsVisible(currentScrollPos < prevScrollPos || currentScrollPos === 0);
    setAtTop(currentScrollPos < 40);
    setPrevScrollPos(currentScrollPos);
  }, [prevScrollPos]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleNavigation = (sectionId: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  // At the top of the home page the navbar sits over the dark hero video,
  // so dark ink is invisible — use light text there. On every other page,
  // and once the user has scrolled past the glass-bar threshold, we're on
  // the light off-white canvas so dark ink reads properly.
  const overDarkHero = atTop && !mobileMenuOpen && location.pathname === "/";

  return (
    <nav
      id="navbarTop"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        atTop && !mobileMenuOpen
          ? "bg-transparent"
          : "border-b border-border/60 bg-background/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="/logo.png"
            alt="Afrika Journals"
            className="h-12 w-auto object-contain md:h-14"
          />
          <span className="brand-wordmark hidden text-lg font-bold sm:inline">
            Afrika Journals
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              onClick={() => handleNavigation(item.target)}
              className={`group relative rounded-full px-4 py-2 text-sm font-medium transition hover:bg-brand/10 hover:text-brand ${
                overDarkHero ? "text-white/90" : "text-foreground/80"
              }`}
            >
              {item.label}
              <span className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-0.5 origin-center scale-x-0 rounded-full bg-brand transition-transform duration-200 group-hover:scale-x-100" />
            </button>
          ))}

          <div
            className={`mx-2 h-6 w-px ${overDarkHero ? "bg-white/30" : "bg-border"}`}
          />

          <Menu as="div" className="relative">
            <Menu.Button
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:border-brand/40 hover:text-brand ${
                overDarkHero
                  ? "border border-white/30 bg-white/10 text-white/90 backdrop-blur-sm"
                  : "border border-border/60 bg-card/60 text-foreground/80"
              }`}
            >
              <Languages className="h-4 w-4" />
            </Menu.Button>
            <Menu.Items className="absolute right-0 mt-2 w-40 overflow-hidden rounded-lg border border-border/60 bg-popover text-popover-foreground shadow-xl">
              {LANGUAGES.map((lang) => (
                <Menu.Item key={lang.code}>
                  {({ active }) => (
                    <button
                      onClick={() => setLanguage(lang.label)}
                      className={`block w-full px-4 py-2 text-left text-sm ${
                        active ? "bg-brand/10 text-brand" : "text-foreground/80"
                      }`}
                    >
                      {lang.label}
                    </button>
                  )}
                </Menu.Item>
              ))}
            </Menu.Items>
          </Menu>

          {isAuthenticated ? (
            <div
              className={`ml-2 flex items-center gap-3 rounded-full px-3 py-1.5 text-sm ${
                overDarkHero
                  ? "bg-white/15 text-white backdrop-blur"
                  : "border border-brand/40 bg-brand/10 text-brand"
              }`}
            >
              <span className="max-w-[9rem] truncate font-medium">
                {user?.user_name || user?.email || "Signed in"}
              </span>
              <a
                href="https://dashboard.afrikajournals.org/"
                className="text-xs underline decoration-dotted underline-offset-2 opacity-80 hover:opacity-100"
              >
                Dashboard
              </a>
              <button
                onClick={signOut}
                className="text-xs underline decoration-dotted underline-offset-2 opacity-80 hover:opacity-100"
              >
                Sign out
              </button>
            </div>
          ) : (
            <a
              href={signInHref()}
              className={`ml-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                overDarkHero
                  ? "bg-brand text-brand-foreground hover:bg-brand/90"
                  : "border border-brand/40 bg-brand/10 text-brand hover:bg-brand hover:text-brand-foreground"
              }`}
            >
              Sign in
            </a>
          )}
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          {!mobileMenuOpen && (
            <Menu as="div" className="relative">
              <Menu.Button
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
                  overDarkHero
                    ? "border border-white/30 bg-white/10 text-white/90 backdrop-blur-sm"
                    : "border border-border/60 bg-card/60 text-foreground/80"
                }`}
              >
                <Languages className="h-4 w-4" />
              </Menu.Button>
              <Menu.Items className="absolute right-0 mt-2 w-40 overflow-hidden rounded-lg border border-border/60 bg-popover text-popover-foreground shadow-xl">
                {LANGUAGES.map((lang) => (
                  <Menu.Item key={lang.code}>
                    {({ active }) => (
                      <button
                        onClick={() => setLanguage(lang.label)}
                        className={`block w-full px-4 py-2 text-left text-sm ${
                          active
                            ? "bg-brand/10 text-brand"
                            : "text-foreground/80"
                        }`}
                      >
                        {lang.label}
                      </button>
                    )}
                  </Menu.Item>
                ))}
              </Menu.Items>
            </Menu>
          )}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
              overDarkHero
                ? "border border-white/30 bg-white/10 text-white/90 backdrop-blur-sm"
                : "border border-border/60 bg-card/60 text-foreground/80"
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col items-stretch py-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                onClick={() => handleNavigation(item.target)}
                className="px-6 py-3 text-left text-sm font-medium text-foreground/85 hover:bg-brand/10 hover:text-brand"
              >
                {item.label}
              </button>
            ))}
            {isAuthenticated ? (
              <div className="mt-2 mx-6 flex flex-col items-stretch gap-2 rounded-2xl border border-brand/20 bg-brand/5 p-3 text-sm">
                <span className="truncate font-medium text-foreground">
                  {user?.user_name || user?.email || "Signed in"}
                </span>
                <a
                  href="https://dashboard.afrikajournals.org/"
                  className="rounded-full bg-brand py-2 text-center text-sm font-semibold text-brand-foreground"
                >
                  Dashboard
                </a>
                <button
                  onClick={signOut}
                  className="rounded-full border border-brand/40 py-2 text-sm text-brand"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <a
                href={signInHref()}
                className="mt-2 mx-6 rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-brand-foreground"
              >
                Sign in
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
