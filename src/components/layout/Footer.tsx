'use client';

import React from 'react';
import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import CurrencySwitcher from './CurrencySwitcher';
import CareiLogo from '@/components/brand/CareiLogo';
import { localizePath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';

type FooterProps = {
  supportPhone?: string;
  supportEmail?: string;
  footerBgColor?: string;
  footerTextColor?: string;
  footerHeadingColor?: string;
  footerAddress1?: string;
  footerAddress2?: string;
  footerLocationsTitle?: string;
  footerNewsletterTitle?: string;
  footerNewsletterText?: string;
  footerNewsletterPlaceholder?: string;
  footerCallUsText?: string;
  footerCopyright?: string;
  footerSocialFacebook?: string;
  footerSocialTwitter?: string;
  footerSocialInstagram?: string;
  footerSocialLinkedin?: string;
  footerColumns?: Array<{ title: string; links: Array<{ label: string; url: string }> }>;
  categories?: Array<{ id: string; name: string; slug: string | null }>;
  footerLogoImage?: string;
  footerDescription?: string;
  footerShowAddress?: boolean;
  footerShowEmail?: boolean;
  footerShowPhone?: boolean;
  footerPaymentAmex?: boolean;
  footerPaymentApplePay?: boolean;
  footerPaymentGooglePay?: boolean;
  footerPaymentMastercard?: boolean;
  footerPaymentVisa?: boolean;
  footerPaymentOpay?: boolean;
  contactSlug?: string;
};

export default function Footer({
  supportPhone = '+33 774367737',
  supportEmail = 'info@roulezutilitaire.com',
  footerBgColor = '#1E212B',
  footerTextColor = '#e2e8f0',
  footerAddress1 = '10 cours La Fayette, 03300 Cusset FRANCE',
  footerCopyright,
  footerSocialFacebook = '#',
  footerSocialTwitter = '#',
  footerSocialInstagram = '#',
  footerLogoImage = '',
  footerDescription,
  footerShowAddress = true,
  footerShowEmail = true,
  footerShowPhone = true,
  contactSlug = 'contact',
}: FooterProps) {
  const locale = useCareiLocale();
  const dict = useCareiDict();

  const phoneDisplay = supportPhone || '+33 774367737';
  const emailDisplay = supportEmail || 'info@roulezutilitaire.com';
  const phoneParts = phoneDisplay.trim().match(/^(\+\d{1,3})\s*(.*)$/);
  const phonePrefix = phoneParts ? phoneParts[1] : '';
  const phoneRest = phoneParts ? phoneParts[2] : phoneDisplay;

  const legalLinks = [
    { label: 'Mentions Légales', href: localizePath('/mentions-legales', locale) },
    { label: 'A propos', href: localizePath('/a-propos', locale) },
    { label: 'Garantie', href: localizePath('/garantie', locale) },
    { label: 'Contact', href: localizePath(`/${contactSlug}`, locale) },
    { label: 'Politique de confidentialité', href: localizePath('/politique-de-confidentialite', locale) },
    { label: 'Politique de Réservation', href: localizePath('/politique-de-reservation', locale) },
    { label: 'Politique de remboursement', href: localizePath('/politique-de-remboursement', locale) },
  ];

  const usefulLinks = [
    { label: 'Annonces', href: localizePath('/shop', locale) },
    { label: 'Financement', href: localizePath('/financement', locale) },
    { label: 'Retours', href: localizePath('/politique-de-remboursement', locale) },
    { label: 'Blog', href: localizePath('/blog', locale) },
    { label: 'FAQ', href: localizePath('/faq', locale) },
    { label: "Conditions générales d'achat", href: localizePath('/conditions-generales-dachat', locale) },
    { label: 'Conditions générales de vente', href: localizePath('/conditions-generales-de-vente', locale) },
  ];

  const defaultDescription = `Nous sommes votre spécialiste en vente d'utilitaires, machines agricoles et engins lourds. Satisfaction client garantie. Nous sommes joignable au ${phoneDisplay}`;

  const addressLines = footerAddress1.includes(',')
    ? [
        footerAddress1.slice(0, footerAddress1.indexOf(',') + 1).trim(),
        footerAddress1.slice(footerAddress1.indexOf(',') + 1).trim(),
      ]
    : [footerAddress1];

  return (
    <footer
      className="font-sans pt-14 sm:pt-16 pb-24 lg:pb-10 relative bg-[#1E212B] text-slate-200"
      style={{ backgroundColor: footerBgColor, color: footerTextColor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
          {/* Column 1: Logo & Description */}
          <div className="lg:col-span-3 space-y-5">
            <Link href={localizePath('/', locale)} className="inline-block">
              <CareiLogo variant="light" logoImage={footerLogoImage} />
            </Link>

            <p className="text-sm text-slate-200 leading-relaxed max-w-xs">
              {footerDescription || defaultDescription}
            </p>
          </div>

          {/* Column 2: LIENS LEGAUX */}
          <div className="lg:col-span-3">
            <h4 className="font-extrabold text-base tracking-wide uppercase mb-5 text-[#FF1A1A]">
              LIENS LEGAUX
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-slate-200">
              {legalLinks.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1A] shrink-0 mt-2" aria-hidden="true" />
                  <Link href={item.href} className="hover:text-white transition leading-snug">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: LIENS UTILES */}
          <div className="lg:col-span-3">
            <h4 className="font-extrabold text-base tracking-wide uppercase mb-5 text-[#FF1A1A]">
              LIENS UTILES
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-slate-200">
              {usefulLinks.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1A] shrink-0 mt-2" aria-hidden="true" />
                  <Link href={item.href} className="hover:text-white transition leading-snug">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Phone, Email, Address */}
          <div className="lg:col-span-3 flex flex-col lg:items-end lg:text-right space-y-3">
            {footerShowPhone && (
              <a
                href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-none hover:opacity-90 transition"
              >
                {phonePrefix && <span className="text-white">{phonePrefix} </span>}
                <span className="text-[#FF4D1A]">{phoneRest}</span>
              </a>
            )}

            {footerShowEmail && (
              <a
                href={`mailto:${emailDisplay}`}
                className="text-sm text-slate-200 hover:text-white transition break-all"
              >
                {emailDisplay}
              </a>
            )}

            {footerShowAddress && footerAddress1 && (
              <div className="text-sm text-slate-200 leading-relaxed pt-1">
                {addressLines.map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Multilingual Language & Currency Selector Strip */}
        <div className="border-t border-white/10 pt-4 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-medium text-slate-400">{dict.footer.languageBarLabel}</span>
            <LanguageSwitcher variant="footer" />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-medium text-slate-400">{dict.footer.currencyBarLabel}</span>
            <CurrencySwitcher variant="footer" />
          </div>
        </div>

        {/* Bottom Bar: Copyright & Social Icons */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-slate-200 text-center sm:text-left">
            {footerCopyright || '© 2021 | ROULEZ UTILITAIRE. Tous droits réservés.'}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={footerSocialFacebook || '#'}
              aria-label="Facebook"
              target={footerSocialFacebook && footerSocialFacebook !== '#' ? '_blank' : undefined}
              rel={footerSocialFacebook && footerSocialFacebook !== '#' ? 'noopener noreferrer' : undefined}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
              </svg>
            </a>
            <a
              href={footerSocialTwitter || '#'}
              aria-label="Twitter"
              target={footerSocialTwitter && footerSocialTwitter !== '#' ? '_blank' : undefined}
              rel={footerSocialTwitter && footerSocialTwitter !== '#' ? 'noopener noreferrer' : undefined}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
              </svg>
            </a>
            <a
              href={footerSocialInstagram || '#'}
              aria-label="Instagram"
              target={footerSocialInstagram && footerSocialInstagram !== '#' ? '_blank' : undefined}
              rel={footerSocialInstagram && footerSocialInstagram !== '#' ? 'noopener noreferrer' : undefined}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4C1.2 2.7.8 3.4.6 4.1.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.2.6 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.2-.3 3-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-3 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.2-.6-3-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.7-.5-3-.6C15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2-2.8-6.2-6.2-6.2zm0 10.2c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm6.4-11.8c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4 1.4-.6 1.4-1.4-.6-1.4-1.4-1.4z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
