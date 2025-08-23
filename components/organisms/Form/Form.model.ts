export interface IFormProps {
    formHeading: string;
    formDetails?: IFormData;
    buttonText: string;
    onSubmit: (formData: IFormData) => void;
}

export interface IFormData {
    title: string;
    destination: string;
    days: string;
    budget: string;
}