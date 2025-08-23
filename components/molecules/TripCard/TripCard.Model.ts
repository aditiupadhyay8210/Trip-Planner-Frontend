export interface ITripCardProps {
    id: string;
    title: string;
    destination: string;
    days: number;
    budget: number;
    onEditClick?: () => void;
}