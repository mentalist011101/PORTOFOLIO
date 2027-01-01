import { activities } from "@/data/activities";
import { articles } from "@/data/articles";
import { badges } from "@/data/badges";
import { chapters } from "@/data/beyond";
import type { BeyondChapter } from "@/data/beyond";
import { credentials } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { activitiesFr } from "@/data/fr/activities";
import { articlesFr } from "@/data/fr/articles";
import { chaptersFr } from "@/data/fr/beyond";
import { credentialsFr } from "@/data/fr/certifications";
import { educationFr } from "@/data/fr/education";
import { experienceFr } from "@/data/fr/experience";
import { galleryFr } from "@/data/fr/gallery";
import { inspirationsFr } from "@/data/fr/inspirations";
import { profileFr } from "@/data/fr/profile";
import { projectsFr } from "@/data/fr/projects";
import { repositoriesFr } from "@/data/fr/repositories";
import { skillsFr } from "@/data/fr/skills";
import { talksFr } from "@/data/fr/talks";
import { thesisFr } from "@/data/fr/thesis";
import { gallery } from "@/data/gallery";
import { inspirations } from "@/data/inspirations";
import { navigation, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { repositories } from "@/data/repositories";
import { skillDomains } from "@/data/skills";
import { talks } from "@/data/talks";
import { thesis } from "@/data/thesis";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { overlay, overlayObject } from "@/i18n/overlay";
import { localize } from "@/i18n/paths";

/**
 * Les données du site dans une langue donnée. Chaque fonction part du fichier
 * anglais de src/data et n'y superpose que les textes traduits de src/data/fr.
 */
const fr = (locale: Locale) => locale === "fr";

export const getProfile = (locale: Locale) => overlayObject(profile, fr(locale) ? profileFr : undefined);
export const getThesis = (locale: Locale) => overlayObject(thesis, fr(locale) ? thesisFr : undefined);
export const getProjects = (locale: Locale) => overlay(projects, fr(locale) ? projectsFr : undefined);
export const getRepositories = (locale: Locale) => overlay(repositories, fr(locale) ? repositoriesFr : undefined);
export const getSkillDomains = (locale: Locale) => overlay(skillDomains, fr(locale) ? skillsFr : undefined);
export const getEducation = (locale: Locale) => overlay(education, fr(locale) ? educationFr(getThesis(locale)) : undefined);
export const getExperience = (locale: Locale) => overlay(experience, fr(locale) ? experienceFr : undefined);
export const getCredentials = (locale: Locale) => overlay(credentials, fr(locale) ? credentialsFr : undefined);
export const getBadges = (_locale: Locale) => badges;
export const getGallery = (locale: Locale) => overlay(gallery, fr(locale) ? galleryFr : undefined);
export const getArticles = (locale: Locale) => overlay(articles, fr(locale) ? articlesFr : undefined);
export const getTalks = (locale: Locale) => overlay(talks, fr(locale) ? talksFr : undefined);
export const getActivities = (locale: Locale) => overlay(activities, fr(locale) ? activitiesFr : undefined);
export const getInspirations = (locale: Locale) =>
	fr(locale) ? inspirations.map((entry) => ({ ...entry, ...inspirationsFr[entry.id] })) : inspirations;

export function getChapters(locale: Locale): readonly BeyondChapter[] {
	if (!fr(locale)) {
		return chapters;
	}
	return chapters.map((chapter) => {
		const translated = chaptersFr[chapter.slug];
		return {
			...chapter,
			...translated,
			sections: chapter.sections.map((section) => ({ ...section, ...translated.sections[section.id] })),
		};
	});
}

export function getChapter(locale: Locale, slug: BeyondChapter["slug"]): BeyondChapter {
	const chapter = getChapters(locale).find((entry) => entry.slug === slug);
	if (chapter === undefined) {
		throw new Error(`Unknown chapter ${slug}`);
	}
	return chapter;
}

/** La navigation principale, libellés traduits et liens préfixés par la langue. */
export function getNavigation(locale: Locale) {
	const t = getDictionary(locale);
	return navigation.map((item) => ({ id: item.id, label: t.nav[item.id], href: localize(locale, item.href) }));
}
