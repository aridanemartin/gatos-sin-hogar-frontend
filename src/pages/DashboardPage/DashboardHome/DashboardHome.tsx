import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CatIcon } from "@assets/icons/svg/CatIcon";
import { Button } from "@components/Button/Button";
import { catMeta } from "@helpers/catLabels";
import styles from "./DashboardHome.module.css";

/** A cat as `GET /cats/admin` returns it. */
interface AdminCat {
	id: number;
	name: string;
	gender: string | null;
	birth_date: string | null;
	has_passed_away: number;
	/** Signed photo URL, or null when the cat has none. */
	picture: string | null;
	location_name: string | null;
	has_description: boolean;
}

type FilterId = "adoption" | "passed" | "noPhoto" | "all";

const FILTERS: { id: FilterId; label: string; test: (cat: AdminCat) => boolean }[] = [
	{ id: "adoption", label: "En adopción", test: (cat) => !cat.has_passed_away },
	{ id: "passed", label: "Fallecidos", test: (cat) => Boolean(cat.has_passed_away) },
	{ id: "noPhoto", label: "Sin foto", test: (cat) => !cat.picture },
	{ id: "all", label: "Todos", test: () => true },
];

function missingInfo(cat: AdminCat): string {
	return [
		!cat.picture && "Sin foto",
		!cat.location_name && "Sin ubicación",
		!cat.has_description && "Sin descripción",
	]
		.filter(Boolean)
		.join(" · ");
}

/** Alphabetical, with unnamed cats (unfinished records) at the end. */
function sortByName(cats: AdminCat[]): AdminCat[] {
	return [...cats].sort((a, b) => {
		const nameA = a.name.trim();
		const nameB = b.name.trim();
		if (!nameA !== !nameB) return nameA ? -1 : 1;
		return nameA.localeCompare(nameB, "es", { sensitivity: "base" });
	});
}

const CatThumb = ({ src }: { src: string | null }) => {
	// A signed URL can still fail (the stored file is gone): show the icon.
	const [failed, setFailed] = useState(false);
	return (
		<div className={styles.thumb}>
			{src && !failed ? (
				<img src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
			) : (
				<CatIcon />
			)}
		</div>
	);
};

export const DashboardHome = () => {
	const [cats, setCats] = useState<AdminCat[] | null>(null);
	const [error, setError] = useState(false);
	const [query, setQuery] = useState("");
	const [filter, setFilter] = useState<FilterId>("adoption");

	useEffect(() => {
		const controller = new AbortController();
		fetch(`${import.meta.env.VITE_BACKEND_BASE_URL}/cats/admin`, {
			credentials: "include",
			signal: controller.signal,
		})
			.then((res) => {
				if (!res.ok) throw new Error(String(res.status));
				return res.json();
			})
			.then(({ data }: { data: AdminCat[] }) => setCats(sortByName(data)))
			.catch((err) => {
				if (err.name !== "AbortError") setError(true);
			});
		return () => controller.abort();
	}, []);

	const counts = useMemo(
		() =>
			Object.fromEntries(
				FILTERS.map((f) => [f.id, cats ? cats.filter(f.test).length : 0]),
			) as Record<FilterId, number>,
		[cats],
	);

	const visible = useMemo(() => {
		if (!cats) return [];
		const test = FILTERS.find((f) => f.id === filter)?.test ?? (() => true);
		const needle = query.trim().toLocaleLowerCase("es");
		return cats.filter(
			(cat) => test(cat) && (!needle || cat.name.toLocaleLowerCase("es").includes(needle)),
		);
	}, [cats, filter, query]);

	return (
		<section className={styles.page}>
			<header className={styles.top}>
				<h1>Gatos</h1>
				<Button to="/dashboard/gatos/create" variant="primary" text="+ Nuevo gato" />
			</header>

			<div className={styles.tools}>
				<label className={styles.search}>
					<span className={styles.searchLabel}>Buscar por nombre</span>
					<input
						type="search"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder="Ej.: Luna"
					/>
				</label>
				<div className={styles.filters} role="group" aria-label="Filtrar gatos">
					{FILTERS.map((f) => (
						<button
							key={f.id}
							type="button"
							className={styles.chip}
							aria-pressed={filter === f.id}
							onClick={() => setFilter(f.id)}
						>
							{f.label}
							<span className={styles.count}>{counts[f.id]}</span>
						</button>
					))}
				</div>
			</div>

			{error && (
				<p className={styles.message} role="alert">
					No se pudo cargar la lista de gatos. Recarga la página para intentarlo de nuevo.
				</p>
			)}
			{!error && !cats && <p className={styles.message}>Cargando…</p>}
			{cats && (
				<>
					<p className={styles.summary} aria-live="polite">
						{visible.length === 1 ? "1 gato" : `${visible.length} gatos`}
					</p>
					{visible.length === 0 ? (
						<p className={styles.message}>Ningún gato coincide con la búsqueda.</p>
					) : (
						<>
							<div className={styles.head} aria-hidden="true">
								<span />
								<span>Nombre</span>
								<span>Ubicación</span>
								<span>Estado</span>
								<span />
							</div>
							<ul className={styles.rows}>
								{visible.map((cat) => {
									const name = cat.name.trim() || "Sin nombre";
									const missing = missingInfo(cat);
									return (
										<li key={cat.id} className={styles.row}>
											<CatThumb src={cat.picture} />
											<div className={styles.who}>
												<strong>{name}</strong>
												<span className={styles.meta}>
													{catMeta(cat.gender, cat.birth_date) || "Sin datos"}
												</span>
												{missing && <span className={styles.warn}>{missing}</span>}
											</div>
											<span className={styles.col}>
												<span className={styles.colLabel}>Ubicación: </span>
												{cat.location_name ?? "—"}
											</span>
											<span className={styles.col}>
												<span className={styles.colLabel}>Estado: </span>
												{cat.has_passed_away ? "Fallecido" : "En adopción"}
											</span>
											<Link
												to={`/dashboard/gatos/${cat.id}/edit`}
												className={styles.edit}
												aria-label={`Editar a ${name}`}
											>
												Editar
											</Link>
										</li>
									);
								})}
							</ul>
						</>
					)}
				</>
			)}
		</section>
	);
};
