import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { localize } from "@/i18n/paths";
import { getDictionary, getLocaleOrDefault } from "@/i18n/server";

export default async function NotFound() {
	const locale = await getLocaleOrDefault();
	const t = getDictionary(locale);

	return (
		<>
			<Header />
			<main className="bg-paper paper-grain">
				<div className="shell flex min-h-[60vh] flex-col items-start justify-center gap-5 pb-20 pt-36">
					<p className="label-mono text-ink-faint">404</p>
					<h1 className="text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.05] text-ink">{t.notFound.title}</h1>
					<p className="text-[1.0625rem] text-ink-soft">{t.notFound.body}</p>
					<Link href={localize(locale, "/")} className="text-[0.9375rem] font-medium text-rust underline underline-offset-4">
						{t.notFound.home}
					</Link>
				</div>
			</main>
			<Footer />
		</>
	);
}
