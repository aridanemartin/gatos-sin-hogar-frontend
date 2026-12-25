import type { LatLngExpression, Map as LeafletMapType } from 'leaflet';
import styles from './LocationsList.module.css';
import { type RefObject, useContext } from 'react';
import { CatEditFormContext } from '@contexts/CatFormContext';

export interface Location {
  id: number;
  name: string;
  x_coord: number;
  y_coord: number;
}
interface LocationsListProps {
  data: Location[];
  mapRef: RefObject<LeafletMapType>;
  currentMapPosition: LatLngExpression;
  handleMapPosition: (coords: LatLngExpression) => void;
}

export const LocationsList = ({
  data,
  mapRef,
  currentMapPosition,
  handleMapPosition
}: LocationsListProps) => {
  const { setSelectedFormValues } = useContext(CatEditFormContext);

  const handleClick = (coords: LatLngExpression) => {
    if (JSON.stringify(coords) === JSON.stringify(currentMapPosition)) return;
    mapRef?.current?.flyTo(coords, 18, { duration: 2 });
    handleMapPosition(coords);

    const selectedLocationId = data.find(
      (location) =>
        location.x_coord === coords[0 as keyof LatLngExpression] &&
        location.y_coord === coords[1 as keyof LatLngExpression]
    )?.id;

    if (selectedLocationId) {
      setSelectedFormValues((prev) => ({
        ...prev,
        locationId: selectedLocationId
      }));
    }
  };

  return (
    <>
      <h2>Localizaciones:</h2>
      <ul className={styles.list}>
        {data.map((location) => {
          return (
            <li
              className={styles.item}
              onClick={() => handleClick([location.x_coord, location.y_coord])}
              key={location.id}
            >
              {location.name}
            </li>
          );
        })}
      </ul>
    </>
  );
};
