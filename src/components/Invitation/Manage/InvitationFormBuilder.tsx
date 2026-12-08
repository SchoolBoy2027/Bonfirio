/**
 * File: InvitationFormBuilder.tsx
 * Project: BonFirio
 * Location: components/Invitation/Manage/
 *
 * Description:
 * Generates the form input configuration for creating
 * and modifying invitation records using InvitationModel
 * and the reusable FormBuilder component.
 *
 * Features:
 * - Generates form inputs from InvitationModel.
 * - Converts selection option values to strings.
 * - Supports initial values for existing records.
 * - Supports configurable submit button text.
 * - Delegates form rendering and validation to FormBuilder.
 * - Passes validated form values to the parent component.
 *
 * Props:
 * - initialValues: Optional initial form field values.
 * - submitButtonText: Optional submit button label.
 * - onSubmit: Callback for validated form values.
 */

import React from "react";

import FormBuilder, {
    type FormInput
} from "../../lib/FormBuilder";

import { InvitationModel } from "../../../model/Invitation";

/**
 * InvitationFormBuilderProps
 *
 * Defines the properties required to initialize
 * and generate the invitation form.
 */
interface InvitationFormBuilderProps
{
    initialValues?: Record<string, string>;
    submitButtonText?: string;
    onSubmit: (values: Record<string, string>) => void;
}

/**
 * InvitationFormBuilder
 *
 * Converts InvitationModel field definitions into
 * the input configuration required by FormBuilder.
 *
 * Numeric selection option values are converted
 * to strings for compatibility with FormBuilder.
 *
 * Form rendering and validation are handled by
 * the reusable FormBuilder component.
 *
 * Validated form values are passed to the parent
 * component through the onSubmit callback.
 *
 * @param props Invitation form builder properties.
 * @returns Configured FormBuilder component.
 */
const InvitationFormBuilder = ({
    initialValues = {},
    submitButtonText = "Submit",
    onSubmit
}: InvitationFormBuilderProps) =>
{
    /**
     * Generates the form input configuration using
     * the field definitions provided by InvitationModel.
     *
     * Converts selection option values to strings
     * without modifying the original model definitions.
     */
    const inputs: FormInput[] = Object.entries(InvitationModel).map(
        ([name, definition]) =>
        {
            const input: FormInput =
            {
                ...definition,
                name: name,
                type: definition.type as FormInput["type"],
                options: undefined
            };

            if ("options" in definition)
            {
                input.options = definition.options.map((option) =>
                {
                    return {
                        value: String(option.value),
                        label: option.label
                    };
                });
            }

            return input;
        }
    );

    // TODO: Support registered-user selection
    // and automatic population of invitee_email.

    // TODO: Restrict RSVP status editing to
    // the invited user.

    return (
        <FormBuilder
            inputs={inputs}
            initialValues={initialValues}
            submitButtonText={submitButtonText}
            onSubmit={onSubmit}
        />
    );
};

export default InvitationFormBuilder;