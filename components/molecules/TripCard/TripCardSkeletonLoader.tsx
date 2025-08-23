
const TripCardSkeleton = () => {
    return (
        <section className="rounded-2xl overflow-hidden shadow-lg bg-white">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 flex justify-between items-center animate-pulse">
                <div>
                    <div className="h-5 w-32 bg-white/50 rounded mb-2"></div>
                    <div className="h-3 w-24 bg-white/30 rounded"></div>
                </div>
                <div className="h-8 w-16 bg-white/50 rounded-lg"></div>
            </div>

            <div className="p-5 space-y-4 animate-pulse">
                <div className="h-4 w-48 bg-gray-200 rounded"></div>
                <div className="h-4 w-28 bg-gray-200 rounded"></div>
                <div className="h-4 w-32 bg-gray-200 rounded"></div>
            </div>
        </section>
    );
};

export default TripCardSkeleton;
