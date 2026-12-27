import { useEffect, useState } from "react";
import { CatCardSkeleton } from "@components/CatCardSkeleton/CatCardSkeleton";
import { GalleryItem } from "@components/GalleryItem/GalleryItem";
import { ImageGallery, type Pagination } from "@components/ImageGallery/ImageGallery";
import { adoptionMailto } from "@consts/contact";
import layout from "@styles/layout.module.css";
import { HowToAdopt } from "./sections/HowToAdopt";
import styles from "./Adopt.module.css";

/** A cat as the public `/cats` endpoint returns it. */
interface Cat {
	id: number;
	name: string;
	gender: string;
	birth_date: string;
	/** Signed photo URL, or null when the cat has none. */
	picture: string | null;
	description: string | null;
	has_chip: number;
	spayed_neutered: number;
}

const PAGE_SIZE = 12;

function catTags(cat: Cat): string[] {
	return [cat.spayed_neutered ? "Esterilizado" : "", cat.has_chip ? "Con chip" : ""].filter(
		Boolean,
	);
}

export const AdoptPage = () => {
	const [cats, setCats] = useState<Cat[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);
	const [pagination, setPagination] = useState<Pagination>({
		itemsPerPage: PAGE_SIZE,
		totalCount: 0,
		totalPages: 1,
		currentPage: 1,
	});

	useEffect(() => {
		const controller = new AbortController();

		async function fetchCats() {
			setLoading(true);
			setError(false);
			try {
				const response = await fetch(
					`${import.meta.env.VITE_BACKEND_BASE_URL}/cats/?pageSize=${pagination.itemsPerPage}&page=${pagination.currentPage}`,
					{ signal: controller.signal },
				);
				if (!response.ok) throw new Error(String(response.status));
				const { data, pagination: paginationObj } = await response.json();
				setCats(data);
				setPagination(paginationObj);
			} catch (err) {
				if ((err as Error).name !== "AbortError") setError(true);
			} finally {
				if (!controller.signal.aborted) setLoading(false);
			}
		}
		fetchCats();

		return () => controller.abort();
	}, [pagination.itemsPerPage, pagination.currentPage]);

	// Changing page from the bottom pager brings the list back into view.
	const goToPage = (page: number) => {
		setPagination((prev) => ({ ...prev, currentPage: page }));
		document.getElementById("cats-title")?.scrollIntoView({ block: "start" });
	};

	return (
		<>
			<div className={layout.wrap}>
				<header className={styles.head}>
					<h1 className={styles.title}>Adopta un gato</h1>
					<p className={styles.lead}>
						Todos están desparasitados y revisados por el veterinario. Elige con calma:
						te ayudamos a encontrar el que encaja contigo.
					</p>
				</header>

				<section
					className={styles.list}
					aria-labelledby="cats-title"
					aria-busy={loading}
				>
					<h2 id="cats-title" className={styles.count}>
						{pagination.totalCount > 0
							? `${pagination.totalCount} gatos buscan casa`
							: "Gatos que buscan casa"}
					</h2>
					{loading && (
						<>
							<p className={styles.srOnly} role="status">
								Cargando gatos…
							</p>
							<div className={styles.skeletonGrid} aria-hidden="true">
								{Array.from({ length: PAGE_SIZE }, (_, index) => (
									<CatCardSkeleton key={index} />
								))}
							</div>
						</>
					)}
					{!loading && error && (
						<p className={styles.message} role="alert">
							No se pudo cargar la lista de gatos. Recarga la página para
							intentarlo de nuevo.
						</p>
					)}
					{!loading && !error && (
						<ImageGallery
							pagination={pagination}
							fetchPrevPage={() => goToPage(pagination.currentPage - 1)}
							fetchNextPage={() => goToPage(pagination.currentPage + 1)}
						>
							{cats.map((cat) => (
								<GalleryItem
									key={cat.id}
									name={cat.name}
									src={cat.picture}
									gender={cat.gender}
									birthDate={cat.birth_date}
									description={cat.description ?? undefined}
									tags={catTags(cat)}
									to={`/gatos/${cat.id}`}
									action={
										<a className={styles.ask} href={adoptionMailto(cat.name)}>
											Preguntar por {cat.name}
										</a>
									}
								/>
							))}
						</ImageGallery>
					)}
				</section>
			</div>
			<HowToAdopt />
		</>
	);
};
