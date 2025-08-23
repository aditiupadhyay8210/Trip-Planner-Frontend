import { IInputProps } from "@/components/atoms/Input/Input.model";

export interface IFormFieldProps extends IInputProps {
    label: string;
    allowDebounce?: boolean;
}