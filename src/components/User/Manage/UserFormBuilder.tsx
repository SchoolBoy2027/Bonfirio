/**
 * File: UserFormBuilder.tsx
 * Project: BonFirio
 * Location: components/User/Manage/
 *
 * Description:
 * Generates the form input configuration for creating
 * and modifying user records using UserModel and the
 * reusable FormBuilder component.
 *
 * Features:
 * - Generates form inputs from UserModel.
 * - Supports manual user entry.
 * - Supports initial values imported from device contacts.
 * - Supports modification of existing user records.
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

import { UserModel } from "../../../model/User";

/**
 * UserFormBuilderProps
 *
 * Defines the properties required to initialize
 * and generate the user form.
 */
interface UserFormBuilderProps
{
    initialValues?: Record<string, string>;
    submitButtonText?: string;
    onSubmit: (values: Record<string, string>) => void;
}

/**
 * UserFormBuilder
 *
 * Converts UserModel field definitions into
 * the input configuration required by FormBuilder.
 *
 * Initial values may originate from manual entry,
 * device contacts, or existing user records.
 *
 * Form rendering and validation are handled by
 * the reusable FormBuilder component.
 *
 * @param props User form builder properties.
 * @returns Configured FormBuilder component.
 */
const UserFormBuilder = ({
    initialValues = {},
    submitButtonText = "Submit",
    onSubmit
}: UserFormBuilderProps) =>
{
    /**
     * Generates the form input configuration using
     * the field definitions provided by UserModel.
     */
    const inputs: FormInput[] = Object.entries(UserModel).map(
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

export default UserFormBuilder;