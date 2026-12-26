// Placeholder until the association confirms its contact address.
export const CONTACT_EMAIL = "xxx@gmail.com";

const VOLUNTEER_SUBJECT = "Quiero ser voluntario/a";
const VOLUNTEER_BODY = [
	"Hola, me gustaría colaborar como voluntario/a.",
	"",
	"Nombre:",
	"Zona de Gran Canaria:",
	"Qué me gustaría hacer (alimentar colonias, curas, campañas...):",
].join("\n");

const mailto = (subject: string, body: string) =>
	`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const VOLUNTEER_MAILTO = mailto(VOLUNTEER_SUBJECT, VOLUNTEER_BODY);

/** Adoption enquiry, optionally about one cat. */
export function adoptionMailto(catName?: string): string {
	const subject = catName ? `Quiero adoptar a ${catName}` : "Quiero adoptar un gato";
	const body = [
		catName
			? `Hola, me interesa adoptar a ${catName}.`
			: "Hola, me gustaría adoptar un gato.",
		"",
		"Nombre:",
		"Teléfono:",
		"Cuéntanos un poco sobre tu casa (piso o casa, otros animales, niños...):",
	].join("\n");
	return mailto(subject, body);
}

/** The association's group on Teaming (1 € a month micro-donations). */
export const TEAMING_URL = "https://www.teaming.net/gatossinhogargc";

// Placeholder until the association confirms its Instagram account.
export const INSTAGRAM_HANDLE = "";
export const INSTAGRAM_URL = INSTAGRAM_HANDLE
	? `https://www.instagram.com/${INSTAGRAM_HANDLE}/`
	: "https://www.instagram.com/";
