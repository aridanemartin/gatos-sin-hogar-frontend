import styles from "./CatCardSkeleton.module.css";

/** Placeholder shown while the cat catalogue is loading. Decorative only. */
export const CatCardSkeleton = () => (
	<div className={styles.card} aria-hidden="true">
		<div className={`${styles.shimmer} ${styles.photo}`} />
		<div className={`${styles.shimmer} ${styles.line} ${styles.name}`} />
		<div className={`${styles.shimmer} ${styles.line} ${styles.meta}`} />
		<div className={styles.description}>
			<div className={`${styles.shimmer} ${styles.line}`} />
			<div className={`${styles.shimmer} ${styles.line} ${styles.short}`} />
		</div>
		<div className={styles.tags}>
			<div className={`${styles.shimmer} ${styles.chip}`} />
			<div className={`${styles.shimmer} ${styles.chip}`} />
		</div>
		<div className={styles.action}>
			<div className={`${styles.shimmer} ${styles.cta}`} />
		</div>
	</div>
);
