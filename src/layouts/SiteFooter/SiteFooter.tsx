import { Link } from "react-router-dom";
import { INSTAGRAM_URL } from "@consts/contact";
import layout from "@styles/layout.module.css";
import { NAV_LINKS } from "../navLinks";
import styles from "./SiteFooter.module.css";

export const SiteFooter = () => {
	return (
		<footer className={styles.footer}>
			<div className={`${layout.wrap} ${styles.inner}`}>
				<p>&copy; {new Date().getFullYear()} Gatos Sin Hogar Gran Canaria</p>
				<nav aria-label="Pie de página">
					<ul className={styles.links}>
						{NAV_LINKS.map((link) => (
							<li key={link.to}>
								<Link to={link.to}>{link.label}</Link>
							</li>
						))}
						<li>
							<a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
								Instagram
							</a>
						</li>
						<li>
							<Link to="/acceso">Acceso voluntarios</Link>
						</li>
					</ul>
				</nav>
			</div>
		</footer>
	);
};
