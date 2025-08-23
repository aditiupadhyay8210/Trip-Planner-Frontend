"use client";
import { FormEvent, useEffect, useState } from "react";
import { IFormData, IFormProps } from "./Form.model";
import { DefaultTripDetail } from "@/utils/contracts";
import { Notification } from "@/utils/notification";
import FormField from "@/components/molecules/FormField/FormField";

/**
 * Properties and events of Form.
 * 
 * 
 * @Prop formHeading - Heading text to display at the top of the form.
 * 
 * @param buttonText - Text to display on the submit button.
 * 
 * @param formDetails - Initial values for the form fields.
 * 
 * @param onSubmit - Callback function invoked when the form is submitted.
 */

const Form: React.FC<IFormProps> = ({ formHeading, buttonText, formDetails = DefaultTripDetail, onSubmit }) => {
  const [formData, setFormData] = useState<IFormData>(formDetails);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState({
    title: false,
    destination: false,
    days: false,
    budget: false,
  });

  useEffect(() => {
    setFormData(formDetails)
  }, [formDetails])


  const handleFormSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const errors = {
      title: !formData.title.trim(),
      destination: !formData.destination.trim(),
      days: !formData.days || +formData.days < 0,
      budget: !formData.budget || +formData.budget < 0,
    };

    setFieldErrors(errors);

    const hasError = Object.values(errors).some(Boolean);
    if (hasError) {
      const message = "Form is invalid";
      setErrorMessage(message);
      Notification.error(message);
      return;
    }

    onSubmit(formData);
  };


  const handleFieldChange = (key: string, value: string) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };
      return updated;
    });
  };


  return (
    <main className="flex justify-center items-center h-full">
      <form
        className="w-full flex justify-center items-center"
        onSubmit={handleFormSubmit}
      >
        <div className="max-w-lg p-6 bg-white shadow-lg rounded-2xl w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {formHeading}
          </h2>
          {errorMessage ? (
            <p className="text-red-500 text-md mt-1">{errorMessage}</p>
          ) : null}
          <main className="space-y-5">
            <FormField
              label="Title"
              placeholder="Enter Title"
              hasError={fieldErrors.title}
              value={formData.title}
              onValueChange={(value) => handleFieldChange("title", value)}
            />

            <FormField
              label="Destination"
              placeholder="Enter Destination"
              value={formData.destination}
              hasError={fieldErrors.destination}
              onValueChange={(value) => handleFieldChange("destination", value)}
            />

            <FormField
              label="Days"
              placeholder="Enter Number Of Days"
              type="number"
              value={formData.days}
              hasError={fieldErrors.days}
              onValueChange={(value) => handleFieldChange("days", value)}
            />

            <FormField
              label="Budget"
              placeholder="Enter Your Budget"
              type="number"
              hasError={fieldErrors.budget}
              value={formData.budget}
              onValueChange={(value) => handleFieldChange("budget", value)}
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-xl"
            >
              {buttonText}
            </button>
          </main>
        </div>
      </form>
    </main>
  );
};

export default Form;
