/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useRouter } from "next/navigation";
import TripCard from "../../components/molecules/TripCard/TripCard";
import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { ITrip } from "@/utils/contracts";
import TripCardSkeleton from "@/components/molecules/TripCard/TripCardSkeletonLoader";
import NoTripFound from "@/components/molecules/NoTripFound/NoTripFound";
import { tripApi } from "@/api/trip-api";
import Input from "@/components/atoms/Input/Input";

const TripList = () => {
  const router = useRouter();
  const [trips, setTrips] = useState<ITrip[]>([]);
  const [isLoading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [searchValue, setSearchValue] = useState<string>("");

  const observer = useRef<IntersectionObserver | null>(null);
  const lastTripRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [isLoading, hasMore]
  );

  const fetchTrips = async (page: number, search = "") => {
    try {
      setLoading(true);
      const { data: response } = await tripApi.getTrips(page, search);

      if (page === 1) {
        setTrips(response.data);
      } else {
        setTrips((prev) => [...prev, ...response.data]);
      }

      setHasMore(response.pagination.page < response.pagination.totalPages);
    } catch {
      setError("Failed to fetch trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips(page, searchValue);
  }, [searchValue]);

  useEffect(() => {
    if (page > 1) fetchTrips(page, searchValue);
  }, [page]);

  const handleSearchValueChange = (value: string) => {
    setSearchValue(value);
    setPage(1);
  };

  const handleEditTrip = (tripId: string) => {
    router.push(`/edit/${tripId}`);
  };

  return (
    <main className="h-auto my-[40px]">
      <h1 className="text-from-blue-500 text-center text-2xl/7 font-bold sm:truncate sm:text-3xl sm:tracking-tight mb-[40px]">
        All Trips
      </h1>
      <div className="flex mb-10 justify-between sticky top-0 bg-white z-[99999] py-7 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] px-[30px] flex-wrap gap-[20px]">
        <Input placeholder="Search Trips" value={searchValue}
          onValueChange={handleSearchValueChange} cssClasses="!w-[400px] px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none [@media(max-width:675px)]:!w-full" />
        <Link
          href="submit"
          className="flex justify-end [@media(max-width:675px)]:w-full"
        >
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 hover:shadow-xl text-white font-bold py-3 px-10 rounded cursor-pointer [@media(max-width:675px)]:w-full">
            Add New Trip
          </button>
        </Link>
      </div>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 mx-[80px]">
        {trips?.length ? trips.map((trip, index) => {
          if (index === trips.length - 1) {
            return (
              <div ref={lastTripRef}
                key={trip.id}>
                <TripCard
                  id={trip.id}
                  title={trip.title}
                  destination={trip.destination}
                  days={trip.days}
                  budget={trip.budget}
                  onEditClick={() => handleEditTrip(trip.id)}
                />
              </div>
            );
          } else {
            return (
              <TripCard
                key={trip.id}
                id={trip.id}
                title={trip.title}
                destination={trip.destination}
                days={trip.days}
                budget={trip.budget}
                onEditClick={() => handleEditTrip(trip.id)}
              />
            );
          }
        }) : null}
        {isLoading &&
          Array.from({ length: 20 }).map((_, i) => (
            <TripCardSkeleton key={i} />
          ))}
      </section>
      {!isLoading && !trips?.length && !error ? <NoTripFound /> : null}
      {error && <p className="text-red-500 text-center mt-5">{error}</p>}
    </main>
  );
};

export default TripList;
