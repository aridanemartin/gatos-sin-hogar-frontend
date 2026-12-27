import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CatIcon } from "@assets/icons/svg/CatIcon";
import { Button } from "@components/Button/Button";
import { ErrorScreen } from "@components/ErrorScreen/ErrorScreen";
import { environment } from "@consts/environments";
import { adoptionMailto } from "@consts/contact";
import { AuthContext } from "@contexts/auth/AuthContext";
import { catMeta } from "@helpers/catLabels";
import type { CatBreeds, CatLocation, Clinic } from "@interfaces/CatForm";
import styles from "./CatProfilePage.module.css";

/**
 * A cat as `GET /cats/:id` returns it. Guests only see the public fields;
 * the rest is rendered only for signed-in volunteers.
 */
interface CatProfile {
	id: number;
	name: string | null;
	gender: string | null;
	birth_date: string | null;
	/** Signed photo URL, or null when the cat has none. */
	picture: unknown;
	description: string | null;
	personality: string | null;
	has_chip: number | null;
	spayed_neutered: number | null;
	breed_id: number | null;
	// Internal / volunteer-only fields.
	has_leukemia?: number | null;
	medical_conditions: string | null;
	dietary_needs: string | null;
	has_passed_away: number | null;
	location_id: number | null;
	clinic_id: number | null;
}

type LoadStatus = "loading" | "ok" | "notFound" | "error";

function leukemiaLabel(value?: number | null): string {
	if (value === null || value === undefined) return "No consta";
	return value ? "Positivo" : "Negativo";
}

export const CatProfilePage = () => {
	const { baseUrl } = environment;
	const { catId } = useParams();
	const { userData } = useContext(AuthContext);
	const isVolunteer = Boolean(userData?.user);

	const [cat, setCat] = useState<CatProfile | null>(null);
	const [status, setStatus] = useState<LoadStatus>("loading");
	const [photoFailed, setPhotoFailed] = useState(false);
	const [breedName, setBreedName] = useState<string | null>(null);
	const [locationName, setLocationName] = useState<string | null>(null);
	const [clinic, setClinic] = useState<Clinic | null>(null);

	useEffect(() => {
		if (!catId) return;

		const controller = new AbortController();
		setStatus("loading");
		setCat(null);
		setPhotoFailed(false);
		setBreedName(null);
		setLocationName(null);
		setClinic(null);

		fetch(`${baseUrl}/cats/${catId}`, { signal: controller.signal })
			.then((res) => {
				if (res.status === 404) {
					setStatus("notFound");
					return null;
				}
				if (!res.ok) throw new Error(String(res.status));
				return res.json() as Promise<CatProfile>;
			})
			.then((data) => {
				if (!data) return;
				setCat(data);
				setStatus("ok");
			})
			.catch((err) => {
				if (err.name !== "AbortError") setStatus("error");
			});

		return () => controller.abort();
	}, [baseUrl, catId]);

	// Breed is public: needed to show the breed name on the profile.
	useEffect(() => {
		if (!cat?.breed_id) return;
		const controller = new AbortController();

		fetch(`${baseUrl}/breeds`, { signal: controller.signal })
			.then((res) => (res.ok ? (res.json() as Promise<CatBreeds[]>) : []))
			.then((breeds) => {
				if (!Array.isArray(breeds)) return;
				setBreedName(breeds.find((breed) => breed.id === cat.breed_id)?.name ?? null);
			})
			.catch(() => {});

		return () => controller.abort();
	}, [baseUrl, cat?.breed_id]);

	// Location and clinic belong to the internal sheet: only fetched with a session.
	useEffect(() => {
		if (!isVolunteer || !cat) return;
		const controller = new AbortController();

		const load = async () => {
			const [locations, clinics] = await Promise.all([
				cat.location_id
					? fetch(`${baseUrl}/locations`, { signal: controller.signal }).then(
							(res) => (res.ok ? (res.json() as Promise<CatLocation[]>) : []),
						)
					: Promise.resolve([] as CatLocation[]),
				cat.clinic_id
					? fetch(`${baseUrl}/clinics`, { signal: controller.signal }).then((res) =>
							res.ok ? (res.json() as Promise<Clinic[]>) : [],
						)
					: Promise.resolve([] as Clinic[]),
			]);
			if (Array.isArray(locations)) {
				setLocationName(
					locations.find((location) => location.id === cat.location_id)?.name ?? null,
				);
			}
			if (Array.isArray(clinics)) {
				setClinic(clinics.find((item) => item.id === cat.clinic_id) ?? null);
			}
		};

		load().catch(() => {});
		return () => controller.abort();
	}, [baseUrl, isVolunteer, cat]);

	if (status === "notFound") {
		return (
			<ErrorScreen
				errorCode="404"
				errorMessage="Este gato no existe"
				description="Puede que el enlace esté mal escrito o que la ficha ya no esté disponible."
			/>
		);
	}

	if (status === "error") {
		return (
			<ErrorScreen
				errorMessage="No se pudo cargar este gato"
				description="Inténtalo de nuevo dentro de un momento."
			/>
		);
	}

	if (status === "loading" || !cat) {
		return <p className={styles.message}>Cargando…</p>;
	}

	const name = cat.name?.trim() || "Sin nombre";
	const isAdoptable = !cat.has_passed_away;
	const hasPhoto =
		typeof cat.picture === "string" && cat.picture !== "" && !photoFailed;
	const meta = [catMeta(cat.gender, cat.birth_date), breedName]
		.filter(Boolean)
		.join(" · ");
	const tags = [
		cat.spayed_neutered ? "Esterilizado" : "",
		cat.has_chip ? "Con chip" : "",
	].filter(Boolean);

	const clinicDetails = [
		clinic?.phone && `Teléfono: ${clinic.phone}`,
		clinic?.email && `Email: ${clinic.email}`,
		clinic?.address && `Dirección: ${clinic.address}`,
	].filter(Boolean);

	return (
		<article className={styles.page}>
			<p className={styles.crumb}>
				<Link to="/adopta">← Todos los gatos</Link>
			</p>

			<div className={styles.layout}>
				<div className={styles.photo}>
					{hasPhoto ? (
						<img
							src={cat.picture as string}
							alt={name}
							onError={() => setPhotoFailed(true)}
						/>
					) : (
						<CatIcon />
					)}
				</div>

				<div className={styles.info}>
					<h1 className={styles.name}>{name}</h1>
					{meta && <p className={styles.meta}>{meta}</p>}
					{tags.length > 0 && (
						<ul className={styles.tags}>
							{tags.map((tag) => (
								<li key={tag}>{tag}</li>
							))}
						</ul>
					)}

					{cat.description && (
						<section className={styles.block}>
							<h2>Sobre {name}</h2>
							<p>{cat.description}</p>
						</section>
					)}

					{cat.personality && (
						<section className={styles.block}>
							<h2>Cómo es</h2>
							<p>{cat.personality}</p>
						</section>
					)}

					<div className={styles.action}>
						{isAdoptable ? (
							<Button
								variant="primary"
								text={`Preguntar por ${name}`}
								href={adoptionMailto(name)}
							/>
						) : (
							<p className={styles.availability}>
								Este gato ya no está en adopción.
							</p>
						)}
					</div>
				</div>
			</div>

			{isVolunteer && (
				<section className={styles.internal} aria-labelledby="internal-title">
					<div className={styles.internalHead}>
						<h2 id="internal-title">Ficha interna</h2>
						<p>Solo visible para voluntarios con sesión iniciada.</p>
					</div>

					<dl className={styles.facts}>
						<div>
							<dt>Estado</dt>
							<dd>{cat.has_passed_away ? "Fallecido" : "En adopción"}</dd>
						</div>
						<div>
							<dt>FeLV (leucemia felina)</dt>
							<dd>{leukemiaLabel(cat.has_leukemia)}</dd>
						</div>
						<div>
							<dt>Condiciones médicas</dt>
							<dd>{cat.medical_conditions?.trim() || "Sin condiciones registradas"}</dd>
						</div>
						<div>
							<dt>Dieta específica</dt>
							<dd>{cat.dietary_needs?.trim() || "Sin dieta específica"}</dd>
						</div>
						<div>
							<dt>Clínica asignada</dt>
							<dd>
								{cat.clinic_id ? clinic?.name ?? "…" : "Sin clínica asignada"}
								{clinicDetails.length > 0 && (
									<span className={styles.clinicDetails}>
										{clinicDetails.map((detail) => (
											<span key={detail}>{detail}</span>
										))}
									</span>
								)}
							</dd>
						</div>
						<div>
							<dt>Ubicación</dt>
							<dd>
								{cat.location_id
									? locationName ?? "…"
									: "Sin ubicación asignada"}
							</dd>
						</div>
					</dl>

					<div className={styles.internalActions}>
						<Button
							variant="secondary"
							text="Editar ficha"
							to={`/dashboard/gatos/${cat.id}/edit`}
						/>
					</div>
				</section>
			)}
		</article>
	);
};
