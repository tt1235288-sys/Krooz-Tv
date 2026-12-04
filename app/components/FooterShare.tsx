'use client';

// Footer share buttons: let visitors share the homepage (not follow social
// accounts, which do not exist yet). Client component only because "Copy link"
// needs the clipboard API; the three share links are plain <a> tags and work
// without JavaScript.

import { useEffect, useRef, useState } from 'react';
import { Facebook, Twitter, Link2, Check } from 'lucide-react';
import { CONSTANTS } from '@/lib/seo';

const BRAND = CONSTANTS.BRAND_NAME;
const SHARE_URL = `${CONSTANTS.SITE_URL.replace(/\/$/, '')}/`;
const SHARE_TEXT = `${BRAND} - IPTV subscription for US viewers`;

const ENC_URL = encodeURIComponent(SHARE_URL);
const ENC_TEXT = encodeURIComponent(SHARE_TEXT);

// Same circle style the footer social icons used before.
const BUTTON_CLASS =
  'group w-10 h-10 rounded-full bg-[#f4f4f6]/[0.05] border border-[#e5e7eb]/15 flex items-center justify-center hover:bg-[#ffd000] hover:border-[#ffd000] transition-all duration-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd000]/60';
// Copied feedback: the same circle in its hover colors.
const COPIED_CLASS =
  'group w-10 h-10 rounded-full bg-[#ffd000] border border-[#ffd000] flex items-center justify-center transition-all duration-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd000]/60';
const ICON_CLASS =
  'w-4 h-4 text-[#e5e7eb]/80 group-hover:text-[#0b0914] transition-colors';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.477-.15-.678.15-.2.301-.778.979-.953 1.18-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.495-.896-.799-1.501-1.786-1.677-2.087-.175-.301-.019-.464.132-.614.135-.135.301-.351.451-.527.151-.176.2-.301.301-.502.1-.201.05-.376-.025-.527-.075-.15-.678-1.634-.929-2.237-.245-.588-.493-.508-.678-.518-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.803.376s-1.054 1.03-1.054 2.511 1.079 2.912 1.23 3.113c.15.201 2.123 3.242 5.143 4.547.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.579-.086 1.78-.728 2.031-1.431.251-.703.251-1.305.176-1.431-.075-.125-.276-.201-.577-.351z" />
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.176L2.05 21.95l4.908-1.34A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2a8.17 8.17 0 0 1-4.28-1.2l-.307-.183-2.912.796.779-2.837-.2-.319A8.17 8.17 0 1 1 12 20.2z" />
    </svg>
  );
}

const SHARE_LINKS = [
  {
    name: 'Facebook',
    href: `https://www.facebook.com/sharer/sharer.php?u=${ENC_URL}`,
    Icon: Facebook,
  },
  {
    name: 'X',
    href: `https://x.com/intent/tweet?url=${ENC_URL}&text=${ENC_TEXT}`,
    Icon: Twitter,
  },
  {
    // No phone number: opens WhatsApp's contact picker to share the link,
    // not a chat with the support line.
    name: 'WhatsApp',
    href: `https://api.whatsapp.com/send?text=${ENC_TEXT}%20${ENC_URL}`,
    Icon: WhatsAppIcon,
  },
] as const;

type CopyState = 'idle' | 'copied' | 'error';

export default function FooterShare() {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copyLink = async () => {
    if (timer.current) clearTimeout(timer.current);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(SHARE_URL);
      } else {
        const ta = document.createElement('textarea');
        ta.value = SHARE_URL;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (!ok) throw new Error('copy failed');
      }
      setState('copied');
    } catch {
      setState('error');
    }
    timer.current = setTimeout(() => setState('idle'), 2500);
  };

  const copyLabel =
    state === 'copied' ? 'Link copied' : state === 'error' ? 'Could not copy link' : `Copy link to ${BRAND}`;

  return (
    <div className="flex items-center gap-3" role="group" aria-label={`Share ${BRAND}`}>
      {SHARE_LINKS.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer nofollow"
          aria-label={`Share ${BRAND} on ${name}`}
          title={`Share on ${name}`}
          className={BUTTON_CLASS}
        >
          <Icon className={ICON_CLASS} aria-hidden="true" />
        </a>
      ))}

      <button
        type="button"
        onClick={copyLink}
        aria-label={copyLabel}
        title={copyLabel}
        className={`${state === 'copied' ? COPIED_CLASS : BUTTON_CLASS} cursor-pointer`}
      >
        {state === 'copied' ? (
          <Check className="w-4 h-4 text-[#0b0914]" aria-hidden="true" />
        ) : (
          <Link2 className={ICON_CLASS} aria-hidden="true" />
        )}
      </button>

      {/* Announces the copy result to screen readers. */}
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? 'Link copied to clipboard' : state === 'error' ? 'Could not copy link' : ''}
      </span>
    </div>
  );
}
