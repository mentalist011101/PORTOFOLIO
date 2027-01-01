import { Clothesline } from "@/components/beyond/Clothesline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getActivities } from "@/i18n/data";
import { getI18n } from "@/i18n/server";

export async function Activities() {
	const { locale, t } = await getI18n();
	const chronological = [...getActivities(locale)].sort((a, b) => a.start.localeCompare(b.start));

	return (
		<section id="activities" className="overflow-hidden bg-kraft/30 paper-grain pb-10 pt-20 sm:pb-12 sm:pt-24">
			<div className="shell">
				<SectionHeader
					eyebrow={t.activities.eyebrow}
					title={
						<>
							{t.activities.titleStart}{" "}
							<span className="font-editorial text-[0.95em] font-normal italic">{t.activities.titleEnd}</span>
						</>
					}
					description={t.activities.description}
				/>
			</div>

			<div className="mt-10">
				<Clothesline activities={chronological} locale={locale} labels={t.activities.line} />
			</div>
		</section>
	);
}
