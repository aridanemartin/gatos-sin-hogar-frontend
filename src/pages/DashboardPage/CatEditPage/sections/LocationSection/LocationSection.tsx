import { MapWidget } from "@components/MapWidget/MapWidget";
import { MapModal } from "@components/MapModal/MapModal";
import type { CatLocation } from "@interfaces/CatForm";
import { type MouseEvent, useState } from "react";
import { Button } from "@components/Button/Button";

interface LocationSectionProps {
	locations: CatLocation[];
	catLocationId: number | null;
	catId?: string;
	className?: string;
}

export const LocationSection = ({
	locations,
	catLocationId,
	catId,
	className,
}: LocationSectionProps) => {
	const [modalOpen, setModalOpen] = useState(false);

	const selectedLocation = locations.find(
		(location) => location.id === catLocationId,
	);

	const selectedLocationPosition = selectedLocation
		? { lat: selectedLocation.x_coord, lng: selectedLocation.y_coord }
		: null;

	const openMapModal = (event: MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();
		setModalOpen(true);
	};

	const closeMapModal = () => {
		setModalOpen(false);
	};

	return (
		<section className={className}>
			<h2>Localización:</h2>
			{selectedLocation?.name ?? "Localización desconocida"}

			{selectedLocationPosition && (
				<MapWidget
					mapPosition={selectedLocationPosition}
					handleMapPosition={() => {}}
					isMarkerDraggable={false}
					styles={{ zIndex: 0, height: "35%", width: "100%" }}
				/>
			)}
			<Button text="Abrir Mapa" onClick={openMapModal} />
			{modalOpen && (
				<MapModal
					catId={catId}
					catLocationId={catLocationId}
					locations={locations}
					closeModal={closeMapModal}
				/>
			)}
		</section>
	);
};
