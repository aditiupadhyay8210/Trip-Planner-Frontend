export interface IInputProps {
    type?: string;
    hasError?: boolean;
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    value?: string | number;
    cssClasses?: string;
    allowDebounce?: boolean;
    onValueChange?: (value: string) => void;
}