/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { tripApi } from "@/api/trip-api";
import { useRouter } from "next/navigation";
import { Notification } from "@/utils/notification";
import { Route } from "@/utils/utils";
import { IFormData } from "@/components/organisms/Form/Form.model";
import Form from "@/components/organisms/Form/Form";

const AddNewTrip = () => {
  const router = useRouter();

  const handleAddNewTrip = async (formValue: IFormData) => {
    try {
      const response = await tripApi.createTrip(formValue);
      Notification.success(`Trip ${response.data.title} Created Successfully`)
    } catch (error: any) {
      Notification.error(error)
    }
    router.push(Route.Dashboard)
  }

  return <Form onSubmit={handleAddNewTrip} buttonText="Add New Trip" formHeading="Create New Trip" />
};

export default AddNewTrip;
