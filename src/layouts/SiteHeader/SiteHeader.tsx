import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logoSrc from "@assets/logos/navLogo.png";
import layout from "@styles/layout.module.css";
import { NAV_LINKS } from "../navLinks";
import styles from "./SiteHeader.module.css";

interface SiteHeaderProps {
	/** Transparent header laid over a full-bleed hero (home page). */
	overlay: boolean;
}

export const SiteHeader = ({ overlay }: SiteHeaderProps) => {
	const [menuOpen, setMenuOpen] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	// `key` changes on every navigation, including links to the current page.
	const { key: locationKey } = useLocation();

	useEffect(() => {
		setMenuOpen(false);
	}, [locationKey]);

	useEffect(() => {
		if (!menuOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			setMenuOpen(false);
			menuButtonRef.current?.focus();
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [menuOpen]);

	const headerClass = [styles.header, overlay ? styles.overlay : styles.solid]
		.filter(Boolean)
		.join(" ");

	return (
		<header className={headerClass}>
			<div className={`${layout.wrap} ${styles.bar}`}>
				<Link to="/" className={styles.brand}>
					<img src={logoSrc} alt="" height={44} />
					<span>
						Gatos Sin Hogar
						<br />
						Gran Canaria
					</span>
				</Link>
				<button
					ref={menuButtonRef}
					type="button"
					className={styles.menuButton}
					aria-expanded={menuOpen}
					aria-controls="site-menu"
					onClick={() => setMenuOpen((open) => !open)}
				>
					{menuOpen ? "Cerrar" : "Menú"}
				</button>
				<nav
					id="site-menu"
					aria-label="Principal"
					className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
				>
					<ul>
						{NAV_LINKS.map((link) => (
							<li key={link.to}>
								<NavLink to={link.to} className={styles.navLink}>
									{link.label}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</header>
	);
};
