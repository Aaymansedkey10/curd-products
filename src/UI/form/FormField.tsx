import React, { forwardRef, type ChangeEvent } from "react";

interface IFormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    inputId: string;
    label: string;
    onChangeFunc?: (e: ChangeEvent<HTMLInputElement>) => void;
    value?: string | number;
    requiredField?: boolean;
}

const FormField = forwardRef<HTMLInputElement, IFormFieldProps>(
    ({ inputId, label, onChangeFunc, value, requiredField, ...rest }, ref) => {
        return (
            <div className={`${inputId}-container`}>
                <label
                    htmlFor={inputId}
                    className="mb-1 inline-block font-bold capitalize"
                >
                    {label}
                    {requiredField && (
                        <span className="text-red-600 ml-1">*</span>
                    )}
                </label>
                <input
                    id={inputId}
                    ref={ref}
                    value={value}
                    onChange={onChangeFunc ?? rest.onChange}
                    {...rest}
                    className="w-full px-4 py-1 border border-gray-300 rounded-lg bg-white  text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-secondary focus:border-blue-secondary appearance-none cursor-pointer mb-2"
                />
            </div>
        );
    }
);

FormField.displayName = "FormField";

export default FormField;
