/**
 * Les données du site (src/data/*.ts) sont écrites en anglais. Une traduction ne
 * redonne que les champs de texte, rangés par identifiant : tout le reste (liens,
 * dates, technologies, images) n'existe qu'à un seul endroit et ne peut pas diverger.
 * Une entrée absente de la traduction reste en anglais plutôt que de disparaître.
 */
export type Translations<T, K extends keyof T> = Readonly<Record<string, Partial<Pick<T, K>>>>;

export function overlay<T extends { readonly id: string }, K extends keyof T>(
	items: readonly T[],
	translations: Translations<T, K> | undefined,
): readonly T[] {
	if (translations === undefined) {
		return items;
	}
	return items.map((item) => {
		const translated = translations[item.id];
		return translated === undefined ? item : { ...item, ...translated };
	});
}

/** Élargit les types littéraux d'un objet `as const` : `"Yaoundé, Cameroon"` devient `string`. */
export type Loosen<T> = T extends string
	? string
	: T extends readonly (infer U)[]
		? readonly Loosen<U>[]
		: T extends object
			? { readonly [K in keyof T]: Loosen<T[K]> }
			: T;

export function overlayObject<T extends object>(base: T, translation: Partial<Loosen<T>> | undefined): Loosen<T> {
	return (translation === undefined ? base : { ...base, ...translation }) as Loosen<T>;
}
