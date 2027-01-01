"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

import { localeCookie, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { switchLocale } from "@/i18n/paths";
import { cx } from "@/lib/utils";

interface LanguageSwitcherProps {
	readonly locale: Locale;
	/** Nom du groupe pour les lecteurs d'écran. */
	readonly label: string;
	/** Phrase lue pour le lien vers l'autre langue, écrite dans cette autre langue. */
	readonly switchLabel: string;
	readonly className?: string;
}

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * EN | FR. Le choix est gardé un an dans un cookie que le proxy relit : une adresse sans
 * langue ramène ensuite le lecteur dans celle qu'il a choisie. La page reste la même,
 * ancre comprise.
 */
export function LanguageSwitcher({ locale, label, switchLabel, className }: LanguageSwitcherProps) {
	const pathname = usePathname();

	const remember = (target: Locale) => (event: MouseEvent<HTMLAnchorElement>) => {
		document.cookie = `${localeCookie}=${target}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
		event.currentTarget.href = `${switchLocale(pathname, target)}${window.location.hash}`;
	};

	return (
		<nav aria-label={label} className={cx("flex items-center rounded-full border border-rule-strong bg-card p-0.5 font-mono text-[0.6875rem]", className)}>
			{locales.map((entry) =>
				entry === locale ? (
					<span key={entry} aria-current="true" className="rounded-full bg-ink px-2.5 py-1 uppercase text-paper">
						{entry}
					</span>
				) : (
					<a
						key={entry}
						href={switchLocale(pathname, entry)}
						hrefLang={entry}
						lang={entry}
						onClick={remember(entry)}
						aria-label={switchLabel}
						className="rounded-full px-2.5 py-1 uppercase text-ink-soft transition-colors hover:text-ink"
					>
						{entry}
					</a>
				),
			)}
		</nav>
	);
}
