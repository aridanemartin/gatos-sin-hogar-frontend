import { Link, NavLink, Outlet } from "react-router-dom";
import styles from "./MainLayout.module.css";
import gatosSinHogarNavLogo from "@assets/logos/navLogo.png";
import { Button } from "@components/Button/Button";

const MainLayout = () => {
	return (
		<div>
			<header>
				<nav className={styles.nav}>
					<img src={gatosSinHogarNavLogo} alt="Gatos Sin Hogar Gran Canaria" height={55} />
					<div className={styles.navLinks}>
						<ul>
							<li>
								<NavLink to="/adopta">Adopta</NavLink>
							</li>
							<li>
								<NavLink to="/voluntariado">Voluntariado</NavLink>
							</li>
							<li>
								<NavLink to="/dona">Dona</NavLink>
							</li>
							<li>
								<NavLink to="/sobre-nosotros">Sobre nosotros</NavLink>
							</li>
						</ul>
						<Button
							text="Login"
							onClick={() => console.log("Adopt button clicked")}
						/>
					</div>
				</nav>
			</header>
			<main className={styles.content}>
				<Outlet />
			</main>
			<footer className={styles.footer}>
				<div className={styles.socials}>
					<Link to="/facebook">
						<img
							src="https://img.icons8.com/ios-glyphs/30/000000/facebook-new.png"
							alt="Facebook"
						/>
					</Link>
					<Link to="/instagram">
						<img
							src="https://img.icons8.com/ios-glyphs/30/000000/instagram-new.png"
							alt="Instagram"
						/>
					</Link>
					<Link to="/twitter">
						<img
							src="https://img.icons8.com/ios-glyphs/30/000000/twitter.png"
							alt="Twitter"
						/>
					</Link>
				</div>
				<p className={styles.copy}>
					&copy; 2024 Gatos Sin Hogar Gran Canaria
				</p>
			</footer>
		</div>
	);
};

export default MainLayout;
