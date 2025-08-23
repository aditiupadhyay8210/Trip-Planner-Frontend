import { ChangeEvent, useState, useEffect, useRef } from "react";
import debounce from "lodash.debounce";
import { IInputProps } from "./Input.model";

/**
 * Properties and events of Input.
 * 
 * 
 * @Prop type - Type of the input.
 * 
 * 
 * @param hasError - Field to identify whether input has error.
 * 
 * 
 * @param placeholder - Placeholder of input.
 * 
 * 
 * @param disabled - Field to make input disabled.
 * 
 * 
 * @param readonly - Field to make input disabled.
 * 
 * @param value - Value of input.
 * 
 * @param cssClasses - Field to add custom css classes.
 * 
 * @param allowDebounce - Field whether to add debounce.
 * 
 * @event onValueChange - Event emitter for value change.
 * 
 */

const Input: React.FC<IInputProps> = ({
    type = "text",
    hasError = false,
    disabled,
    readonly,
    placeholder,
    value,
    onValueChange,
    allowDebounce = true,
    cssClasses = "",
}) => {
    const [internalValue, setInternalValue] = useState(value);

    const debouncedEmitRef = useRef(
        debounce((val: string) => {
            onValueChange(val);
        }, allowDebounce ? 300 : 0)
    );

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value;
        setInternalValue(val);
        debouncedEmitRef.current(val);
    };

    useEffect(() => {
        setInternalValue(value);
    }, [value]);

    return (
        <input
            type={type}
            disabled={disabled}
            readOnly={readonly}
            placeholder={placeholder}
            value={internalValue}
            onChange={handleInputChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none ${hasError ? "border-red-500" : ""
                } ${cssClasses}`}
        />
    );
};

export default Input;
