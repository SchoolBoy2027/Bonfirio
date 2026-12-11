/**
 * File: MapWrapper.ts
 * Project: BonFirio
 *
 * Description:
 * Reusable wrapper for GPS location retrieval, distance
 * calculations, and estimated travel times.
 *
 * Features:
 * - Request foreground location permissions.
 * - Retrieve current GPS coordinates.
 * - Calculate distance using the Haversine formula.
 * - Calculate best-case and worst-case travel times.
 *
 * Distance is returned in miles.
 * Travel times are returned in minutes.
 *
 * Usage tips
 * const origin = await MapWrapper.getCurrentLocation();
 * const destination = {
 * latitude: event.latitude,
 * longitude: event.longitude
 * };
 * const estimate = MapWrapper.calculateTravelEstimate(
 * origin,
 * destination
 * );
 */

import * as Location from "expo-location";

export interface Coordinates
{
    latitude: number;
    longitude: number;
}

export interface TravelEstimate
{
    distanceMiles: number;
    bestCaseMinutes: number;
    worstCaseMinutes: number;
}

export default class MapWrapper
{
    /**
     * Requests permission to access the device location.
     *
     * @returns Promise<boolean>
     */
    public static async requestPermissions(): Promise<boolean>
    {
        const permission =
            await Location.requestForegroundPermissionsAsync();

        return permission.granted;
    }

    /**
     * Retrieves the current GPS coordinates.
     *
     * @returns Promise<Coordinates>
     */
    public static async getCurrentLocation(): Promise<Coordinates>
    {
        const authorized = await this.requestPermissions();

        if (!authorized)
        {
            throw new Error("Location permission denied.");
        }

        const location = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced
        });

        const coordinates: Coordinates = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude
        };

        return coordinates;
    }

    /**
     * Converts degrees to radians.
     *
     * @param degrees Angular measurement in degrees.
     * @returns number
     */
    private static toRadians(degrees: number): number
    {
        return degrees * Math.PI / 180;
    }

    /**
     * Calculates distance between two GPS coordinates
     * using the Haversine formula (as the crow flies).
     *
     * @param origin Starting coordinates.
     * @param destination Destination coordinates.
     * @returns Distance in miles.
     */
    public static calculateDistance(
        origin: Coordinates,
        destination: Coordinates
    ): number
    {
        const earthRadius = 3958.8;

        const latitudeDifference = this.toRadians(
            destination.latitude - origin.latitude
        );

        const longitudeDifference = this.toRadians(
            destination.longitude - origin.longitude
        );

        const originLatitude = this.toRadians(origin.latitude);

        const destinationLatitude = this.toRadians(
            destination.latitude
        );

        const a =
            Math.sin(latitudeDifference / 2) ** 2 +
            Math.cos(originLatitude) *
            Math.cos(destinationLatitude) *
            Math.sin(longitudeDifference / 2) ** 2;

        const c = 2 * Math.asin(Math.sqrt(Math.min(1, a)));

        const distance = earthRadius * c;

        return distance;
    }

    /**
     * Calculates estimated best-case and worst-case
     * travel times between two GPS coordinates.
     *
     * @param origin Starting coordinates.
     * @param destination Destination coordinates.
     * @param averageSpeed Average speed in MPH.
     * @param travelFactor Worst-case travel multiplier.
     * @returns TravelEstimate
     */
    public static calculateTravelEstimate(
        origin: Coordinates,
        destination: Coordinates,
        averageSpeed: number = 50,
        travelFactor: number = 1.5
    ): TravelEstimate
    {
        if (averageSpeed <= 0 || travelFactor < 1)
        {
            throw new Error("Invalid travel estimate parameters.");
        }

        const distanceMiles = this.calculateDistance(
            origin,
            destination
        );

        const bestCaseMinutes =
            (distanceMiles / averageSpeed) * 60;

        const worstCaseMinutes =
            bestCaseMinutes * travelFactor;

        const estimate: TravelEstimate = {
            distanceMiles: distanceMiles,
            bestCaseMinutes: bestCaseMinutes,
            worstCaseMinutes: worstCaseMinutes
        };

        return estimate;
    }

    
}