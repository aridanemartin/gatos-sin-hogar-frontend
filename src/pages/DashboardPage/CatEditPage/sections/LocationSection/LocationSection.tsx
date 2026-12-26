import { type MouseEvent, useState } from "react";
import { Button } from "@components/Button/Button";
import { MapModal } from "@components/MapModal/MapModal";
import { MapWidget } from "@components/MapWidget/MapWidget";
import type { CatLocation } from "@interfaces/CatForm";
import block from "../formBlock.module.css";

interface LocationSectionProps {
	locations: CatLocation[];
	catLocationId: number | null;
	catId?: string;
}

export const LocationSection = ({ locations, catLocationId, catId }: LocationSectionProps) => {
	const [modalOpen, setModalOpen] = useState(false);

	const selectedLocation = locations.find((location) => location.id === catLocationId);
	const selectedLocationPosition = selectedLocation
		? { lat: selectedLocation.x_coord, lng: selectedLocation.y_coord }
		: null;

	const openMapModal = (event: MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();
		setModalOpen(true);
	};

	return (
		<fieldset className={block.block}>
			<legend className={block.title}>Ubicación</legend>
			<p>
				<strong>{selectedLocation?.name ?? "Sin ubicación asignada"}</strong>
			</p>
			{selectedLocationPosition && (
				<MapWidget
					mapPosition={selectedLocationPosition}
					handleMapPosition={() => {}}
					isMarkerDraggable={false}
					styles={{ zIndex: 0, height: "240px", width: "100%" }}
				/>
			)}
			<div>
				<Button
					text={selectedLocation ? "Cambiar ubicación" : "Elegir ubicación"}
					onClick={openMapModal}
				/>
			</div>
			{modalOpen && (
				<MapModal
					catId={catId}
					catLocationId={catLocationId}
					locations={locations}
					closeModal={() => setModalOpen(false)}
				/>
			)}
		</fieldset>
	);
};
