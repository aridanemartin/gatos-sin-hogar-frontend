import { Outlet, useLocation } from "react-router-dom";
import layout from "@styles/layout.module.css";
import { SiteHeader } from "./SiteHeader/SiteHeader";
import { DashboardHeader } from "./DashboardHeader/DashboardHeader";
import { SiteFooter } from "./SiteFooter/SiteFooter";
import styles from "./MainLayout.module.css";

const FULL_BLEED_PATHS = ["/", "/voluntariado", "/adopta", "/dona"];

const MainLayout = () => {
	// Pages that start with a full-bleed hero manage their own width.
	const { pathname } = useLocation();
	const isHome = pathname === "/";
	const isDashboard = pathname.startsWith("/dashboard");
	// The cat editor lays out its own column and sticky save bar.
	const isFullBleed =
		FULL_BLEED_PATHS.includes(pathname) || pathname.startsWith("/dashboard/gatos/");

	return (
		<div className={styles.page}>
			{isDashboard ? <DashboardHeader /> : <SiteHeader overlay={isHome} />}
			<main className={isFullBleed ? undefined : `${layout.wrap} ${styles.content}`}>
				<Outlet />
			</main>
			<SiteFooter />
		</div>
	);
};

export default MainLayout;
