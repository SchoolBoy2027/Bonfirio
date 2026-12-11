/**
 * File: ChoreFormBuilder.tsx
 * Project: BonFirio
 * Location: components/Chore/Manage/
 *
 * Description:
 * Generates the form input configuration for creating
 * and modifying chore records using ChoreModel and
 * the reusable FormBuilder component.
 *
 * Features:
 * - Generates form inputs from ChoreModel.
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

import { ChoreModel } from "../../../model/Chore";
import { Text, View } from "react-native";
/**
 * ChoreFormBuilderProps
 *
 * Defines the properties required to initialize
 * and generate the chore form.
 */
interface ChoreFormBuilderProps
{
    initialValues?: Record<string, string>;
    submitButtonText?: string;
    onSubmit: (values: Record<string, string>) => void;
    canEdit?: boolean;
}

/**
 * ChoreFormBuilder
 *
 * Converts ChoreModel field definitions into the
 * input configuration required by FormBuilder.
 *
 * Form rendering and validation are handled by
 * the reusable FormBuilder component.
 *
 * Validated form values are passed to the parent
 * component through the onSubmit callback.
 *
 * @param props Chore form builder properties.
 * @returns Configured FormBuilder component.
 */
const ChoreFormBuilder = ({
    initialValues = {},
    submitButtonText = "Submit",
    onSubmit,
     canEdit = true
}: ChoreFormBuilderProps) =>
{
    /**
     * Generates the form input configuration using
     * the field definitions provided by ChoreModel.
     */
    const inputs: FormInput[] = Object.entries(ChoreModel).map(
        ([name, definition]) =>
        {
            return {
                ...definition,
                name: name,
                type: definition.type as FormInput["type"]
            };
        }
    );

    // TODO: Populate participants associated with the event.

return (
    <View>
        {canEdit && (
            <FormBuilder
                inputs={inputs}
                initialValues={initialValues}
                submitButtonText={submitButtonText}
                onSubmit={onSubmit}
            />
        )}

        {!canEdit && (
            <View>
                {inputs.filter((input) =>
                {
                    return !input.hidden;
                }).map((input) =>
                {
                    return (
                        <View key={input.name}>
                            <Text>{input.label}</Text>
                            <Text>{initialValues[input.name] || ""}</Text>
                        </View>
                    );
                })}
            </View>
        )}
    </View>
);
};

export default ChoreFormBuilder;