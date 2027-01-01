import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tape } from "@/components/ui/Tape";
import { getProfile } from "@/i18n/data";
import { getI18n } from "@/i18n/server";

export async function About() {
	const { locale, t } = await getI18n();
	const profile = getProfile(locale);
	const facts = [
		{ term: t.about.facts.basedIn, value: profile.location },
		{ term: t.about.facts.school, value: `${profile.schoolShort}, ${profile.university}` },
		{ term: t.about.facts.workingOn, value: t.about.facts.workingOnValue },
		{ term: t.about.facts.languages, value: t.about.facts.languagesValue },
		{ term: t.about.facts.lookingFor, value: t.about.facts.lookingForValue },
	];

	return (
		<section id="about" className="bg-paper paper-grain py-20 sm:py-24">
			<div className="shell">
				<SectionHeader
					eyebrow={t.about.eyebrow}
					title={
						<>
							{t.about.titleStart}
							<br className="hidden sm:block" /> {t.about.titleEnd}
						</>
					}
				/>

				<div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
					<div className="flex flex-col">
						{/* PLACEHOLDER TEXT — profile.intro in src/data/profile.ts */}
						<div className="space-y-6">
							{profile.intro.map((paragraph, index) => (
								<Reveal key={paragraph.slice(0, 24)} delay={index * 90}>
									<p className="text-[1.0625rem] leading-[1.75] text-ink-soft">{paragraph}</p>
								</Reveal>
							))}
						</div>

						<Reveal delay={280} className="mt-10 lg:mt-auto lg:pt-16">
							<blockquote className="border-l-2 border-ember pl-6">
								<p className="font-editorial text-[1.35rem] italic leading-snug text-ink">
									{t.about.quote}
								</p>
							</blockquote>
						</Reveal>
					</div>

					<Reveal delay={160} className="relative">
						<div className="relative rotate-[0.8deg] rounded-card border border-rule bg-card p-7 shadow-lift">
							<Tape className="-top-3 left-10" />
							<h3 className="label-mono text-ink-faint">{t.about.fieldNotes}</h3>

							<dl className="mt-5 space-y-4 text-sm">
								{facts.map((fact) => (
									<div key={fact.term} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-rule pb-4 last:border-0 last:pb-0">
										<dt className="font-mono text-[0.6875rem] uppercase tracking-wider text-ink-faint">{fact.term}</dt>
										<dd className="text-ink">{fact.value}</dd>
									</div>
								))}
							</dl>

							<h3 className="label-mono mt-7 text-ink-faint">{t.about.currentlyWorkingOn}</h3>
							<ul className="mt-4 space-y-2.5">
								{profile.focus.map((item) => (
									<li key={item} className="flex gap-3 text-sm text-ink-soft">
										<span aria-hidden className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
										{item}
									</li>
								))}
							</ul>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

