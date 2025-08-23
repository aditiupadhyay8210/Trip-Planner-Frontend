"use client";
import { ITripCardProps } from "./TripCard.Model";

/**
 * Properties and events of card.
 * 
 * 
 * @Prop title - Title of the trip.
 * 
 * 
 * @param destination - Destination of the trip.
 * 
 * 
 * @param days - Total number of days to cover trip.
 * 
 * 
 * @param budget - Budget which will be used for trip.
 * 
 * 
 * @event onEditClick - Event emitter for edit click.
 * 
 */

const TripCard: React.FC<ITripCardProps> = ({
  title,
  destination,
  days,
  budget,
  onEditClick,
}) => {
  const handleEditClick = () => {
    onEditClick?.();
  };

  return (
    <section className="rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-shadow duration-300">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="text-sm opacity-80">Explore your dream trip</p>
        </div>

        <button
          className="bg-white text-blue-600 px-3 py-1 rounded-lg text-sm font-medium hover:bg-blue-100 transition cursor-pointer"
          onClick={handleEditClick}
        >
          Edit
        </button>
      </div>

      <div className="p-5 space-y-3">
        <p className="text-gray-700 flex items-center">
          <span className="font-semibold min-w-[100px]">Destination:</span> <span className="truncate">{destination}</span>
        </p>
        <p className="text-gray-700 flex items-center">
          <span className="font-semibold min-w-[100px]">Days:</span> <span className="truncate">{days} days</span>
        </p>
        <p className="text-gray-700 flex items-center">
          <span className="font-semibold min-w-[100px]">Budget:</span> <span className="truncate"> ₹ {budget.toLocaleString()}</span>
        </p>
      </div>
    </section>
  );
};

export default TripCard;
