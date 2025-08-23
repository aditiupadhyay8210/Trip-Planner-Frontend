import { IFormData } from "@/components/organisms/Form/Form.model";
import client from "./client";

export const tripApi = {
  getTrips: (page: number, search?: string) => {
    return client.get("", {
      params: {
        page,
        limit: 10,
        ...(search ? { title: search } : {}),
      },
    });
  },
  createTrip: (trip: IFormData) => client.post("", trip),
  getTrip: (tripId: string) => client.get(`/${tripId}`),
  updateTrip: (tripId: string, data: IFormData) => client.put(`/${tripId}`, data),
};
