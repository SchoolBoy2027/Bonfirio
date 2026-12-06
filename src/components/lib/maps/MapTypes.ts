export interface MapLocation {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  placeId?: string;
}

export interface MapService {
  searchLocations(query: string): Promise<MapLocation[]>;
  getDirections(
    start: MapLocation,
    destination: MapLocation
  ): Promise<unknown>;
}