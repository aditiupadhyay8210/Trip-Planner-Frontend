/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { tripApi } from "@/api/trip-api";
import Form from "@/components/organisms/Form/Form";
import { IFormData } from "@/components/organisms/Form/Form.model";
import { DefaultTripDetail } from "@/utils/contracts";
import { Notification } from "@/utils/notification";
import { Route } from "@/utils/utils";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const EditExistingTrip = ({ tripId }: { tripId: string }) => {
  const router = useRouter();
  const [tripDetail, setTripDetail] = useState(DefaultTripDetail);

  useEffect(() => {
    fetchExistingTripDetails();
  }, []);

  const fetchExistingTripDetails = async () => {
    try {
      const { data } = await tripApi.getTrip(tripId);

      setTripDetail(data)
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const handleEditExistingTrip = async (formValue: IFormData) => {
    try {
      await tripApi.updateTrip(tripId, formValue);
      Notification.success("Trip Updated Successfully")
    } catch (error: any) {
      Notification.error(error)
    }
    router.push(Route.Dashboard)
  };

  return <Form formDetails={tripDetail} onSubmit={handleEditExistingTrip} buttonText="Save" formHeading="Edit Trip" />;
};

export default EditExistingTrip;
