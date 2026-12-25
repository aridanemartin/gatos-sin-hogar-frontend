import { forwardRef, type Ref } from "react";
import styles from "./Modal.module.css";

interface ModalProps {
	children: JSX.Element;
	className?: string;
	closeModal: () => void;
}

export const Modal = forwardRef(function Modal(
	{ children, closeModal, className }: ModalProps,
	ref: Ref<HTMLDivElement>,
) {
	const dialogClasses = [styles.dialog, className].filter(Boolean).join(" ");

	return (
		<>
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop click is a mouse shortcut; the close button covers keyboard users */}
			<div className={styles.backdrop} onClick={closeModal} />
			<div className={dialogClasses} ref={ref}>
				{children}
				<button type="button" className={styles.closeButton} onClick={closeModal}>
					Close
				</button>
			</div>
		</>
	);
});
