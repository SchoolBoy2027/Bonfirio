/**
 * File: EventFormBuilder.tsx
 * Project: BonFirio
 *
 * Description:
 * Generates the event entry form using FormBuilder
 * and the EventModel field definitions.
 *
 * Form Fields:
 * - event_id
 * - organizer_id
 * - event_type
 * - title
 * - description
 * - start_date
 * - end_date
 * - location_name
 * - address
 * - latitude
 * - longitude
 * - created_at
 *
 * Notes:
 * - Field definitions are maintained in model/Event.ts.
 * - FormBuilder handles rendering and validation.
 * - Parent handles submitted event data.
 * - onSubmit and submitButtonText are passed through.
 */

import React from "react";
import FormBuilder, { type FormInput } from "../../lib/FormBuilder";
import { EventModel } from "../../../model/Event";

/**
 * EventFormBuilderProps
 *
 * Defines the properties required to generate and
 * submit the event form.
 *
 * @property onSubmit - Callback for submitting form values.
 * @property initialValues - Initial form field values.
 * @property submitButtonText - Text displayed on the submit button.
 */
interface EventFormBuilderProps
{
    onSubmit: (values: Record<string, string>) => void;
    initialValues?: Record<string, string>;
    submitButtonText?: string;
}

/**
 * EventFormBuilder
 *
 * Generates the event form using the model's
 * field definitions.
 *
 * @param props Event form builder properties.
 * @returns React Native event form.
 */
const EventFormBuilder = ({
    onSubmit,
    initialValues = {},
    submitButtonText = "Submit"
}: EventFormBuilderProps) =>
{
    const inputs: FormInput[] = Object.entries(EventModel).map(
        ([name, definition]) =>
        {
            return {
                ...definition,
                name: name,
                type: definition.type as FormInput["type"]
            };
        }
    );

    return (
        <FormBuilder
            inputs={inputs}
            initialValues={initialValues}
            submitButtonText={submitButtonText}
            onSubmit={onSubmit}
        />
    );
};

export default EventFormBuilder;