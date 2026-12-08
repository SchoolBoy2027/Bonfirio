/**
 * File: ExpenseFormBuilder.tsx
 * Project: BonFirio
 *
 * Description:
 * Generates the expense entry form using FormBuilder
 * and the ExpenseModel field definitions.
 *
 * Form Fields:
 * - id
 * - organizer_id
 * - event_id
 * - user_id
 * - title
 * - description
 * - amount
 * - split_type
 * - expense_date
 *
 * Notes:
 * - Field definitions are maintained in model/Expense.ts.
 * - FormBuilder handles rendering and validation.
 * - Parent handles submitted expense data.
 * - onSubmit and submitButtonText are passed through.
 */

import React from "react";
import FormBuilder, { type FormInput } from "../../lib/FormBuilder";
import { ExpenseModel } from "../../../model/Expense";

/**
 * ExpenseFormBuilderProps
 *
 * Defines the properties required to generate and
 * submit the expense form.
 */
interface ExpenseFormBuilderProps
{
    onSubmit: (values: Record<string, string>) => void;
    initialValues?: Record<string, string>;
    submitButtonText?: string;
}

/**
 * ExpenseFormBuilder
 *
 * Generates the expense form using the model's
 * field definitions.
 *
 * @param props Expense form builder properties.
 * @returns React Native expense form.
 */
const ExpenseFormBuilder = ({
    onSubmit,
    initialValues = {},
    submitButtonText = "Submit"
}: ExpenseFormBuilderProps) =>
{
    const inputs: FormInput[] = Object.entries(ExpenseModel).map(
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

export default ExpenseFormBuilder;