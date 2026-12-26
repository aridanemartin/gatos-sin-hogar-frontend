import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
	type CredentialResponse,
	GoogleLogin,
	GoogleOAuthProvider,
} from "@react-oauth/google";
import { AuthContext } from "@contexts/auth/AuthContext";
import UseToast from "@hooks/UseToast";
import styles from "./AccessPage.module.css";

const GOOGLE_CLIENT_ID =
	"931564268310-88ndm6pbslj18n1a2tgq5h1trenpdcm2.apps.googleusercontent.com";
const API = import.meta.env.VITE_BACKEND_BASE_URL;

export const AccessPage = () => {
	const navigate = useNavigate();
	const { setUserData } = useContext(AuthContext);
	const { toastError } = UseToast();

	const handleLogin = async ({ credential }: CredentialResponse) => {
		const res = await fetch(`${API}/auth/google`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			credentials: "include",
			body: JSON.stringify({ token: credential }),
		});

		if (!res.ok) {
			toastError("No se pudo iniciar sesión. Inténtalo de nuevo.");
			return;
		}

		// Refresh the session so protected routes see the new user.
		const me = await fetch(`${API}/auth/me`, { credentials: "include" });
		setUserData(await me.json());
		navigate("/dashboard/gatos/create");
	};

	return (
		<section className={styles.access}>
			<h1>Acceso voluntarios</h1>
			<p>Entra con la cuenta de Google con la que te registraste.</p>
			<GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
				<GoogleLogin
					onSuccess={handleLogin}
					onError={() => toastError("Error al conectar con Google.")}
				/>
			</GoogleOAuthProvider>
		</section>
	);
};
