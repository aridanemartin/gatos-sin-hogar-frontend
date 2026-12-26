import { Outlet, useLocation } from "react-router-dom";
import layout from "@styles/layout.module.css";
import { SiteHeader } from "./SiteHeader/SiteHeader";
import { SiteFooter } from "./SiteFooter/SiteFooter";
import styles from "./MainLayout.module.css";

const MainLayout = () => {
	// The home page starts with a full-bleed hero, so it manages its own width.
	const isHome = useLocation().pathname === "/";

	return (
		<div className={styles.page}>
			<SiteHeader overlay={isHome} />
			<main className={isHome ? undefined : `${layout.wrap} ${styles.content}`}>
				<Outlet />
			</main>
			<SiteFooter />
		</div>
	);
};

export default MainLayout;
