import { Suspense } from "react";
import Link from "next/link";
import { getCars } from "../lib/cars";

async function CarList() {
  const cars = await getCars();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cars.map((car) => {
        const prices = car.variants.map((v) => v.ex_showroom_price);
        const minPrice = prices.length ? Math.min(...prices) : null;
        const fuels = [...new Set(car.variants.map((v) => v.fuel_type))];

        return (
          <Link
            key={car.id}
            href={`/cars/${car.id}`}
            className="rounded-xl border p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="mb-3 flex h-32 items-center justify-center rounded bg-gray-100 text-gray-400">
              {car.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={car.image_url}
                  alt={car.name}
                  className="h-full object-contain"
                />
              ) : (
                "No image yet"
              )}
            </div>
            <p className="text-sm text-gray-500">{car.brands?.name}</p>
            <h2 className="text-xl font-semibold">{car.name}</h2>
            <p className="text-sm text-gray-600">
              {car.body_type} | {car.seats} seats | {fuels.join(", ")}
            </p>
            {minPrice && (
              <p className="mt-2 font-medium">
                Starts at Rs. {minPrice.toLocaleString("en-IN")}{" "}
                <span className="text-xs text-gray-500">(ex-showroom)</span>
              </p>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-2 text-3xl font-bold">Car Advisor</h1>
      <p className="mb-8 text-gray-600">Find the right car for your needs.</p>

      <Suspense fallback={<p className="text-gray-500">Loading cars...</p>}>
        <CarList />
      </Suspense>
    </main>
  );
}