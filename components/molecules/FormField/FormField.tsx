import Input from "@/components/atoms/Input/Input";
import { IFormFieldProps } from "./FormField.model";

/**
 * Properties and events of FormField.
 * 
 * 
 * @param label - Label text to display for the field.
 * 
 * @param placeholder - Placeholder text for the input field.
 * 
 * @param disabled - Field to make input disabled.
 * 
 * @param readonly - Field to make input read-only.
 * 
 * @param allowDebounce - Field to enable debounce on value change.
 * 
 * @param type - Type of input (text, number, etc.).
 * 
 * @param value - Current value of the input field.
 * 
 * @param hasError - Field to identify whether input has error.
 * 
 * @event onValueChange - Event emitter for value change.
 */

const FormField: React.FC<IFormFieldProps> = ({
  label,
  placeholder,
  disabled,
  readonly,
  allowDebounce = false,
  type = "text",
  value = "",
  hasError = false,
  onValueChange,
}) => {

  return (
    <section>
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <Input type={type}
        disabled={disabled}
        readonly={readonly}
        allowDebounce={allowDebounce}
        placeholder={placeholder}
        value={value}
        onValueChange={onValueChange}
        hasError={hasError} />
    </section>
  );
};

export default FormField;
