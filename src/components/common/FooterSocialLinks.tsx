import type { CSSProperties } from "react";

const socials = [
  {
    name: "Facebook",
    color: "#1877F2",
    href: import.meta.env.VITE_SOCIAL_FACEBOOK_URL,
    icon: (
      <path
        fill="currentColor"
        d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.7.3-1 1-1Z"
      />
    ),
  },
  {
    name: "Instagram",
    color: "#E4405F",
    href: import.meta.env.VITE_SOCIAL_INSTAGRAM_URL,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5"
          fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4"
          fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </>
    ),
  },
  {
    name: "WhatsApp",
    color: "#25D366",
    href: import.meta.env.VITE_SOCIAL_WHATSAPP_URL,
    icon: (
      <>
        <path
          d="M3 21l1.5-5A9 9 0 1 1 8 20Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M8 7c-2 2 0 6 3 8s5 2 6 0l-3-2-1 1c-2-1-3-2-3-3l1-1-2-3Z"
          fill="currentColor"
        />
      </>
    ),
  },
  {
    name: "Telegram",
    color: "#26A5E4",
    href: import.meta.env.VITE_SOCIAL_TELEGRAM_URL,
    icon: (
      <path
        fill="currentColor"
        d="M2 11l19-8-4 18-6-5-3 3v-6l9-7-11 7Z"
      />
    ),
  },
];

export function FooterSocialLinks() {
  return (
    <div className="footer-socials">
      {socials.map(({ name, color, href, icon }) => {
        const style = {
          "--social-color": color,
        } as CSSProperties;

        const content = (
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
          >
            {icon}
          </svg>
        );

        return typeof href === "string" && href.startsWith("https://") ? (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="footer-social"
            style={style}
          >
            {content}
          </a>
        ) : (
          <span
            key={name}
            role="img"
            aria-label={name}
            className="footer-social"
            style={style}
          >
            {content}
          </span>
        );
      })}
    </div>
  );
}
