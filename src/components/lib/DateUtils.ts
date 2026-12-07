
/**
 * File: DateUtils.ts
 * Purpose: Centralized date utility functions.
 *
 * Description:
 * Provides reusable methods for converting and formatting
 * dates using the YYYY-MM-DD format.
 */

class DateUtils {

    /**
 * stringToDate()
 * Converts a YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss
 * string to a local Date object.
 * Returns the current date and time if the string is invalid.
 *
 * @param value - Date string to convert.
 * @returns Date
 */
public static stringToDate(value: string): Date {

    let retVal = new Date();

    const dateTimeParts = value.split("T");
    const dateParts = dateTimeParts[0].split("-");

    if (dateParts.length === 3) {

        const year = Number(dateParts[0]);
        const month = Number(dateParts[1]);
        const day = Number(dateParts[2]);

        let hours = 0;
        let minutes = 0;
        let seconds = 0;

        if (dateTimeParts.length === 2) {

            const timeParts = dateTimeParts[1].split(":");

            hours = Number(timeParts[0]);
            minutes = Number(timeParts[1]);
            seconds = Number(timeParts[2]);
        }

        const date = new Date(
            year,
            month - 1,
            day,
            hours,
            minutes,
            seconds
        );

        if (
            !Number.isNaN(date.getTime()) &&
            DateUtils.dateToString(date) === dateTimeParts[0] &&
            date.getHours() === hours &&
            date.getMinutes() === minutes &&
            date.getSeconds() === seconds
        ) {
            retVal = date;
        }
    }

    return retVal;
}

    /**
     * dateToString()
     * Converts a Date object to a YYYY-MM-DD string
     * using the local calendar date.
     *
     * @param date - Date object to format.
     * @returns string or empty
     */
    public static dateToString(date: Date | null | undefined): string {
        let retVal ='';

        if (date !== null && date !== undefined && !isNaN(date.getTime())){
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const day = String(date.getDate()).padStart(2, "0");
            retVal= `${year}-${month}-${day}`;
        }
        return retVal;
    }

    /**
     * currentDate()
     * Returns the current local date as a YYYY-MM-DD string.
     *
     * @returns Current date string.
     */
    public static currentDate(): string {
        const today = new Date();
        return DateUtils.dateToString(today);
    }
    /**
     * currentTimestamp()
     * Returns the current timestamp in milliseconds.
     *
     * @returns Current timestamp as a number.
     */
    public static currentTimestamp(): number {
        return Date.now();
    }

    /**
     * Creates an independent copy of a Date object.
     */
    public static copyDate(value: Date): Date {
        return new Date(value.getTime());
    }

    /**
     * timestampToDate()
     * Converts a timestamp in milliseconds to a Date object.
     *
     * @param timestamp - Timestamp in milliseconds.
     * @returns Date object.
     */
    public static timestampToDate(timestamp: number): Date
    {
        return new Date(timestamp);
    }

}

export default DateUtils;
