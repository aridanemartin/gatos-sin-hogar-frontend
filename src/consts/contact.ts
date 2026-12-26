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

export const VOLUNTEER_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
	VOLUNTEER_SUBJECT,
)}&body=${encodeURIComponent(VOLUNTEER_BODY)}`;
