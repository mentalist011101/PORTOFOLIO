import { RetroTv } from "@/components/beyond/RetroTv";
import { Reveal } from "@/components/ui/Reveal";
import { getInspirations } from "@/i18n/data";
import { getI18n } from "@/i18n/server";

export async function Inspirations() {
	const { locale, t } = await getI18n();

	return (
		<section
			id="inspirations"
			className="relative overflow-hidden py-20 sm:py-24"
			// Papier peint rétro à rayures, dans les tons kraft de la charte.
			style={{ background: "repeating-linear-gradient(90deg, rgba(201,168,124,0.12) 0 22px, transparent 22px 44px), var(--color-paper)" }}
		>
			<div className="shell">
				<Reveal className="max-w-2xl">
					<p className="font-hand text-[1.5rem] font-medium leading-none text-ink-soft">{t.inspirations.onRepeat}</p>
					<h2 className="mt-2 text-[clamp(1.9rem,4.6vw,3.1rem)] leading-[1.05] text-ink">
						{t.inspirations.title} <span className="font-hand text-[0.8em] font-bold text-rust">{t.inspirations.titleNote}</span>
					</h2>
					<p className="mt-5 text-[0.975rem] leading-relaxed text-ink-soft">{t.inspirations.intro}</p>
				</Reveal>

				<Reveal className="mt-12">
					<RetroTv channels={getInspirations(locale)} labels={t.tv} />
				</Reveal>
			</div>
		</section>
	);
}
