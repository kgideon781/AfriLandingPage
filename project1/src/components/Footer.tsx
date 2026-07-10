import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const navigation = {
    explore: [
      { name: "Journals", href: "/journals" },
      { name: "Articles", href: "/articles" },
      { name: "About", href: "/#about" },
      { name: "FAQ", href: "/#faq" },
    ],
    account: [
      { name: "Sign up", href: "https://dashboard.afrikajournals.org/sign-up" },
      { name: "Log in", href: "https://dashboard.afrikajournals.org/sign-in" },
      {
        name: "Submit manuscript",
        href: "https://dashboard.afrikajournals.org",
      },
    ],
    resources: [
      { name: "Support", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "Terms & Conditions", href: "#" },
      { name: "Video Guide", href: "#" },
    ],
  };

  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-4 md:text-left">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">
              <img
                src="/logo.png"
                alt="Afrika Journals"
                className="h-14 w-auto object-contain"
              />
              <span className="brand-wordmark text-xl font-bold">
                Afrika Journals
              </span>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Spotlighting African research and fostering global appreciation
              for the continent's intellectual diversity.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground md:justify-start">
              <Mail size={16} />
              <span>info@AfrikaJournals.com</span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand">
              Explore
            </h3>
            <ul className="space-y-2">
              {navigation.explore.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand">
              Account
            </h3>
            <ul className="space-y-2">
              {navigation.account.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand">
              Resources
            </h3>
            <ul className="space-y-2">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          <p>© Copyright 2026, Afrika Journals. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
