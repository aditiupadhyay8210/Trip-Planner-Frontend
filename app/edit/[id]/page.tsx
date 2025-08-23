import EditExistingTrip from "@/Pages/EditExistingTrip/EditExistingTrip"

export default function Edit({ params }: { params: { id: string } }) {
    return <EditExistingTrip tripId={params.id} />
}