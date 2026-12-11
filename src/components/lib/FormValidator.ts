/**
 * File: FormValidator.ts
 * Purpose: Reusable validation for FormBuilder.
 *
 * Description:
 * Validates fields using FormInput[] definitions.
 * Returns a boolean and provides the Errors getter
 * to retrieve validation errors.
 *
 * Supports static and dynamically populated select fields.
 */

import DateUtils from "./DateUtils";
import type { FormInput } from "./FormBuilder";

/**
 * FormValidator
 *
 * Provides reusable validation for dynamically generated form fields.
 *
 * Validates required fields and checks input values according to
 * their configured data types:
 *
 * - text: Validates length and control characters.
 * - multiline: Validates length and control characters.
 * - currency: Validates numeric format and positive amounts.
 * - integer: Validates whole numbers, including negative values.
 * - number: Validates positive and negative decimal numbers.
 * - date: Validates date strings using DateUtils.
 * - select: Validates selections against static options when supplied.
 *
 * Empty optional fields are permitted.
 *
 * Validation errors are stored by field name and can be retrieved
 * through the Errors getter.
 *
 * Note:
 * Client-side validation improves data integrity but does not
 * replace server-side validation or database injection protection.
 *
 * @example
 * const validator = new FormValidator();
 * const valid = validator.validate(inputs, values);
 * const errors = validator.Errors;
 */
class FormValidator
{
    private isValid: boolean = false;
    private errors: Record<string, string> = {};

    /**
     * Errors
     *
     * Returns the validation error list.
     *
     * @returns Record<string, string>
     */
    public get Errors(): Record<string, string>
    {
        return this.errors;
    }

    /**
     * validate()
     *
     * Validates form values against their field definitions.
     * Required fields must contain a value.
     * Empty optional fields are not validated.
     *
     * @param inputs - Form field definitions.
     * @param values - Submitted form values.
     * @returns boolean
     */
    public validate(
        inputs: FormInput[],
        values: Record<string, string>
    ): boolean
    {
        this.errors = {};

        inputs.forEach((input) =>
        {
            const value = values[input.name] ?? "";

            if (value.trim().length === 0)
            {
                if (input.required)
                {
                    this.errors[input.name] =
                        `${input.label} is required`;
                }
            }
            else
            {
                switch (input.type)
                {
                    case "currency":
                        this.validateCurrency(input, value);
                        break;

                    case "integer":
                        this.validateInteger(input, value);
                        break;

                    case "number":
                        this.validateNumber(input, value);
                        break;

                    case "date":
                        this.validateDate(input, value);
                        break;

                    case "select":
                        this.validateSelect(input, value);
                        break;

                    case "text":
                        this.validateText(input, value);
                        break;

                    case "multiline":
                        this.validateMultiline(input, value);
                        break;
                }
            }
        });

        this.isValid = Object.keys(this.errors).length === 0;

        return this.isValid;
    }

    /**
     * validateNumber()
     *
     * Validates a floating-point numeric value.
     * Allows positive numbers, negative numbers, zero,
     * and decimal values.
     *
     * @param input - Field configuration.
     * @param value - Value to validate.
     * @returns void
     */
    private validateNumber(
        input: FormInput,
        value: string
    ): void
    {
        const number = Number(value);
        const validFormat = /^-?\d+(\.\d+)?$/.test(value);

        if (Number.isNaN(number))
        {
            this.errors[input.name] = "Value must be numeric";
        }
        else if (!Number.isFinite(number))
        {
            this.errors[input.name] = "Value must be finite";
        }
        else if (!validFormat)
        {
            this.errors[input.name] = "Invalid number format";
        }
    }

    /**
     * validateCurrency()
     *
     * Validates that a currency amount is numeric, correctly
     * formatted, finite, and greater than zero.
     *
     * @param input - Field configuration.
     * @param value - Value to validate.
     * @returns void
     */
    private validateCurrency(
        input: FormInput,
        value: string
    ): void
    {
        const amount = Number(value);
        const validFormat = /^\d+(\.\d{1,2})?$/.test(value);

        if (Number.isNaN(amount))
        {
            this.errors[input.name] =
                "Currency amount must be numeric";
        }
        else if (!Number.isFinite(amount))
        {
            this.errors[input.name] =
                "Currency amount must be finite";
        }
        else if (!validFormat)
        {
            this.errors[input.name] =
                "Invalid currency format";
        }
        else if (amount <= 0)
        {
            this.errors[input.name] =
                "Currency amount must be greater than zero";
        }
    }

    /**
     * validateInteger()
     *
     * Validates that a value is a whole number.
     * Allows positive numbers, negative numbers, and zero.
     *
     * @param input - Field configuration.
     * @param value - Value to validate.
     * @returns void
     */
    private validateInteger(
        input: FormInput,
        value: string
    ): void
    {
        const number = Number(value);
        const validFormat = /^-?\d+$/.test(value);

        if (Number.isNaN(number))
        {
            this.errors[input.name] = "Value must be numeric";
        }
        else if (!Number.isFinite(number))
        {
            this.errors[input.name] = "Value must be finite";
        }
        else if (!validFormat)
        {
            this.errors[input.name] = "Invalid integer format";
        }
        else if (!Number.isInteger(number))
        {
            this.errors[input.name] =
                "Value must be a whole number";
        }
    }

    /**
     * validateDate()
     *
     * Validates a date string in YYYY-MM-DD format.
     * Confirms that the date exists on the calendar.
     *
     * @param input - Field configuration.
     * @param value - Date string to validate.
     * @returns void
     */
    private validateDate(
        input: FormInput,
        value: string
    ): void
    {
        const validFormat = /^\d{4}-\d{2}-\d{2}$/.test(value);

        if (!validFormat)
        {
            this.errors[input.name] = "Invalid date format";
        }
        else
        {
            const date = DateUtils.stringToDate(value);

            if (date === null)
            {
                this.errors[input.name] = "Invalid date";
            }
            else if (Number.isNaN(date.getTime()))
            {
                this.errors[input.name] = "Invalid date";
            }
            else if (DateUtils.dateToString(date) !== value)
            {
                this.errors[input.name] = "Invalid date";
            }
        }
    }

    /**
     * validateSelect()
     *
     * Validates selections against predefined static options.
     *
     * Dynamically populated select fields are controlled by
     * FormBuilder. Required-field validation ensures that a
     * selection has been made when required.
     *
     * @param input - Field configuration.
     * @param value - Selected value to validate.
     * @returns void
     */
    private validateSelect(
        input: FormInput,
        value: string
    ): void
    {
        if (input.options && !input.query)
        {
            const exists = input.options.some((option) =>
            {
                return option.value === value;
            });

            if (!exists)
            {
                this.errors[input.name] = "Invalid selection";
            }
        }
    }

    /**
     * validateText()
     *
     * Validates single-line text input.
     *
     * @param input - Field configuration.
     * @param value - Text to validate.
     * @returns void
     */
    private validateText(
        input: FormInput,
        value: string
    ): void
    {
        if (value.length > 255)
        {
            this.errors[input.name] =
                "Text cannot exceed 255 characters";
        }
        else if (/[\x00-\x1F\x7F]/.test(value))
        {
            this.errors[input.name] =
                "Text contains invalid control characters";
        }
    }

    /**
     * validateMultiline()
     *
     * Validates multiline text input.
     *
     * @param input - Field configuration.
     * @param value - Text to validate.
     * @returns void
     */
    private validateMultiline(
        input: FormInput,
        value: string
    ): void
    {
        if (value.length > 2000)
        {
            this.errors[input.name] =
                "Text cannot exceed 2000 characters";
        }
        else if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(value))
        {
            this.errors[input.name] =
                "Text contains invalid control characters";
        }
    }
}

export default FormValidator;