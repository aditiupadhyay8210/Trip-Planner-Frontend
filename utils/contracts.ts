
export interface ITrip {
    title: string;
    destination: string;
    days: number;
    budget: number;
    id: string;
    createdAt: string
}

export const DefaultTripDetail = {
    title: "",
    destination: "",
    days: "",
    budget: "",
}