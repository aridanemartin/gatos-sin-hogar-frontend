import { Button } from "@components/Button/Button";
import { VOLUNTEER_MAILTO } from "@consts/contact";
import styles from "./StickyJoinBar.module.css";

/** Mobile-only bar that keeps the volunteer call to action in reach. */
export const StickyJoinBar = () => (
	<div className={styles.bar}>
		<Button
			variant="primary"
			text="Quiero ser voluntario"
			href={VOLUNTEER_MAILTO}
			className={styles.button}
		/>
	</div>
);
