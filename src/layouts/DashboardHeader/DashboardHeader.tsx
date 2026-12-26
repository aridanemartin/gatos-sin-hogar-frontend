import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "@contexts/auth/AuthContext";
import layout from "@styles/layout.module.css";
import styles from "./DashboardHeader.module.css";

const API = import.meta.env.VITE_BACKEND_BASE_URL;

/** Header for the volunteers' panel: replaces the public header on /dashboard. */
export const DashboardHeader = () => {
	const { setUserData } = useContext(AuthContext);
	const navigate = useNavigate();
	const [leaving, setLeaving] = useState(false);

	const logout = async () => {
		setLeaving(true);
		try {
			await fetch(`${API}/auth/logout`, { method: "POST", credentials: "include" });
		} finally {
			// Drop the session locally even if the request failed.
			setUserData(null);
			navigate("/");
		}
	};

	return (
		<header className={styles.header}>
			<div className={`${layout.wrap} ${styles.bar}`}>
				<Link to="/dashboard" className={styles.brand}>
					Panel
				</Link>
				<nav aria-label="Panel" className={styles.nav}>
					<NavLink to="/dashboard" end className={styles.link}>
						Gatos
					</NavLink>
					<Link to="/" className={styles.link}>
						Ver la web
					</Link>
				</nav>
				<button type="button" className={styles.logout} onClick={logout} disabled={leaving}>
					{leaving ? "Saliendo…" : "Salir"}
				</button>
			</div>
		</header>
	);
};
