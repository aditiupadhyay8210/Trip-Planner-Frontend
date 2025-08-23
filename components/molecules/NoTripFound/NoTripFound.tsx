import Image from "next/image";

const NoTripFound = () => {
    return (
        <section className="flex justify-center items-center flex-col">
            <Image
                src="/no-trip.jpg"
                alt="Error loading image"
                height={400}
                width={400}
            />
            <h1 className="text-3xl font-bold mt-5">No Trip Found</h1>

        </section>
    );
};

export default NoTripFound;
