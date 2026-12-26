import { Outlet, useLocation } from "react-router-dom";
import layout from "@styles/layout.module.css";
import { SiteHeader } from "./SiteHeader/SiteHeader";
import { SiteFooter } from "./SiteFooter/SiteFooter";
import styles from "./MainLayout.module.css";

const FULL_BLEED_PATHS = ["/", "/voluntariado", "/adopta"];

const MainLayout = () => {
	// Pages that start with a full-bleed hero manage their own width.
	const { pathname } = useLocation();
	const isHome = pathname === "/";
	const isFullBleed = FULL_BLEED_PATHS.includes(pathname);

	return (
		<div className={styles.page}>
			<SiteHeader overlay={isHome} />
			<main className={isFullBleed ? undefined : `${layout.wrap} ${styles.content}`}>
				<Outlet />
			</main>
			<SiteFooter />
		</div>
	);
};

export default MainLayout;
