import type { ReactNode } from "react";
import styles from "./ImageGallery.module.css";

export interface Pagination {
	itemsPerPage: number;
	totalCount: number;
	totalPages: number;
	currentPage: number;
}

interface ImageGalleryProps {
	/** Cards, already rendered (e.g. <GalleryItem />). */
	children: ReactNode;
	pagination: Pagination;
	fetchNextPage: () => void;
	fetchPrevPage: () => void;
}

export const ImageGallery = ({
	children,
	pagination,
	fetchNextPage,
	fetchPrevPage,
}: ImageGalleryProps) => {
	const { totalPages, currentPage } = pagination;

	return (
		<>
			<div className={styles.grid}>{children}</div>
			{totalPages > 1 && (
				<nav className={styles.pagination} aria-label="Páginas">
					<button
						type="button"
						className={styles.pageButton}
						onClick={fetchPrevPage}
						disabled={currentPage <= 1}
					>
						← Anteriores
					</button>
					<span aria-live="polite">
						Página {currentPage} de {totalPages}
					</span>
					<button
						type="button"
						className={styles.pageButton}
						onClick={fetchNextPage}
						disabled={currentPage >= totalPages}
					>
						Siguientes →
					</button>
				</nav>
			)}
		</>
	);
};
