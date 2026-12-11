/**
 * File: ToDoFormBuilder.tsx
 * Project: BonFirio
 * Location: components/ToDo/Manage/
 *
 * Description:
 * Generates the form input configuration for creating
 * and modifying ToDo records using ToDoModel and
 * the reusable FormBuilder component.
 *
 * Features:
 * - Generates form inputs from ToDoModel.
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


import FormBuilder, {
    type FormInput
} from "../../lib/FormBuilder";

import { ToDoModel } from "../../../model/ToDo";

/**
 * ToDoFormBuilderProps
 *
 * Defines the properties required to initialize
 * and generate the ToDo form.
 */
interface ToDoFormBuilderProps {
    initialValues?: Record<string, string>;
    submitButtonText?: string;
    canEdit?: boolean;
    onSubmit: (values: Record<string, string>) => void;
}

/**
 * ToDoFormBuilder
 *
 * Converts ToDoModel field definitions into the
 * input configuration required by FormBuilder.
 *
 * Form rendering and validation are handled by
 * the reusable FormBuilder component.
 *
 * Validated form values are passed to the parent
 * component through the onSubmit callback.
 *
 * @param props ToDo form builder properties.
 * @returns Configured FormBuilder component.
 */
const ToDoFormBuilder = ({
    initialValues = {},
    submitButtonText = "Submit",
    canEdit = true,
    onSubmit
}: ToDoFormBuilderProps) => {
    /**
     * Generates the form input configuration using
     * the field definitions provided by ToDoModel.
     */
    const inputs: FormInput[] = Object.entries(ToDoModel).map(
        ([name, definition]) => {
            return {
                ...definition,
                name: name,
                type: definition.type as FormInput["type"]
            };
        }
    );

    // TODO: Populate assigned-user selection options
    // using participants associated with the event.
    // TODO: Implement canEdit using FormBuilder's future
    // readOnly input property when canEdit is false.

    return (
        <FormBuilder
            inputs={inputs}
            initialValues={initialValues}
            submitButtonText={submitButtonText}
            onSubmit={onSubmit}
        />
    );
};

export default ToDoFormBuilder;