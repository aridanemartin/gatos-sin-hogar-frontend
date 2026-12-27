import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Outlet } from "react-router";
import { VaccineEditPage } from "./pages/DashboardPage/VaccineEditPage/VaccineEditPage";
import { VolunteerEditPage } from "./pages/DashboardPage/VolunteerEditPage/VolunteerEditPage";
import { CatEditPage } from "./pages/DashboardPage/CatEditPage/CatEditPage";
import { DashboardHome } from "./pages/DashboardPage/DashboardHome/DashboardHome";
import { TaskEditPage } from "./pages/DashboardPage/TaskEditPage/TaskEditPage";
import { HomePage } from "./pages/HomePage/HomePage";
import { AdoptPage } from "./pages/Adopt/Adopt";
import { DonatePage } from "./pages/DonatePage/DonatePage";
import { CatProfilePage } from "./pages/CatProfilePage/CatProfilePage";
import { CatEditFormContextProvider } from "@contexts/CatFormContext";
import MainLayout from "./layouts/MainLayout";
import { AuthContext } from "@contexts/auth/AuthContext";
import { ErrorScreen } from "./components/ErrorScreen/ErrorScreen";
import { VolunteerPage } from "./pages/VolunteerPage/VolunteerPage";
import { AccessPage } from "./pages/AccessPage/AccessPage";

const ProtectedRoute = () => {
	const { userData, loading } = useContext(AuthContext);

	if (loading) {
		return <p>Cargando…</p>;
	}

	return userData?.user ? <Outlet /> : <Navigate to="/" />;
};

function App() {
	return (
		<Routes>
			<Route path="/" element={<MainLayout />}>
				<Route index element={<HomePage />} />
				<Route element={<ProtectedRoute />}>
					<Route path="dashboard">
						<Route index element={<DashboardHome />} />

						<Route
							path="gatos/create"
							element={
								<CatEditFormContextProvider>
									<CatEditPage />
								</CatEditFormContextProvider>
							}
						/>
						<Route
							path="gatos/:catId/edit"
							element={
								<CatEditFormContextProvider>
									<CatEditPage isEditPage />
								</CatEditFormContextProvider>
							}
						/>
						<Route
							path="voluntariado/:volunteerId/edit"
							element={<VolunteerEditPage />}
						/>
						<Route path="vacunas" element={<VaccineEditPage />} />
						<Route path="tareas" element={<TaskEditPage />} />
					</Route>
				</Route>
				<Route path="voluntariado" element={<VolunteerPage />} />

				<Route path="adopta" element={<AdoptPage />} />
				<Route path="dona" element={<DonatePage />} />
				<Route path="gatos/:catId" element={<CatProfilePage />} />
				<Route path="acceso" element={<AccessPage />} />
				<Route
					path="*"
					element={
						<ErrorScreen
							errorCode="404"
							errorMessage="Esta página no existe"
							description="Puede que el enlace esté mal escrito o que la página se haya movido."
						/>
					}
				/>
			</Route>
		</Routes>
	);
}

export default App;
