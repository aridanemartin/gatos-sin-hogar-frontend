export const GENDER_LABEL: Record<string, string> = { MALE: "Macho", FEMALE: "Hembra" };

/** Age in whole years, e.g. "3 años"; undefined for a missing or invalid date. */
export function ageLabel(birthDate?: string | null): string | undefined {
	if (!birthDate) return undefined;
	const born = new Date(birthDate);
	if (Number.isNaN(born.getTime())) return undefined;
	const now = new Date();
	let years = now.getFullYear() - born.getFullYear();
	const beforeBirthday =
		now.getMonth() < born.getMonth() ||
		(now.getMonth() === born.getMonth() && now.getDate() < born.getDate());
	if (beforeBirthday) years -= 1;
	if (years < 1) return "Menos de 1 año";
	return years === 1 ? "1 año" : `${years} años`;
}

/** "Macho · 3 años", skipping the parts that are unknown. */
export function catMeta(gender?: string | null, birthDate?: string | null): string {
	return [gender && GENDER_LABEL[gender], ageLabel(birthDate)].filter(Boolean).join(" · ");
}
