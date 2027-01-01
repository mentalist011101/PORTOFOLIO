import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { defaultLocale, isLocale, localeCookie, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

/**
 * Toute adresse sans langue (`/`, `/beyond`, `/beyond/mind`…) est redirigée vers sa
 * version `/en/…` ou `/fr/…` : les anciens liens continuent de marcher. La langue
 * choisie dans le sélecteur (cookie) passe avant celle du navigateur.
 */
export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const first = pathname.split("/")[1];
	if (isLocale(first)) {
		return NextResponse.next();
	}

	const url = request.nextUrl.clone();
	url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
	const response = NextResponse.redirect(url);
	// La redirection dépend du cookie et du navigateur : un cache partagé ne doit pas la resservir à tous.
	response.headers.set("Vary", "Cookie, Accept-Language");
	response.headers.set("Cache-Control", "private, no-store");
	return response;
}

function pickLocale(request: NextRequest): Locale {
	const chosen = request.cookies.get(localeCookie)?.value;
	if (isLocale(chosen)) {
		return chosen;
	}
	return negotiate(request.headers.get("accept-language"));
}

/** La langue préférée du navigateur parmi celles du site, d'après les poids `q` d'Accept-Language. */
export function negotiate(header: string | null): Locale {
	if (header === null) {
		return defaultLocale;
	}

	const ranked = header
		.split(",")
		.map((part, index) => {
			const [tag = "", ...params] = part.trim().split(";");
			const q = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
			const weight = q === undefined ? 1 : Number.parseFloat(q.slice(2));
			return { language: tag.toLowerCase().split("-")[0] ?? "", weight: Number.isNaN(weight) ? 0 : weight, index };
		})
		.filter((entry) => entry.weight > 0)
		.sort((a, b) => b.weight - a.weight || a.index - b.index);

	for (const { language } of ranked) {
		if ((locales as readonly string[]).includes(language)) {
			return language as Locale;
		}
	}
	return defaultLocale;
}

export const config = {
	// Ni les API, ni les fichiers internes de Next, ni les fichiers de public/ (tout ce qui a une extension).
	matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
