import { TechMarquee } from "@/components/ui/TechMarquee";
import { TornEdge } from "@/components/ui/TornEdge";
import { getI18n } from "@/i18n/server";

export async function StackBand() {
	const { t } = await getI18n();

	return (
		<section aria-label={t.stack.label} className="relative my-12 bg-night night-grid text-white sm:my-16">
			<TornEdge position="top" className="text-night" />
			<TornEdge position="bottom" className="text-night" />

			<div className="shell py-12 lg:py-14">
				<p className="label-mono mb-6 text-white/55">{t.stack.title}</p>
				<TechMarquee />
			</div>
		</section>
	);
}
