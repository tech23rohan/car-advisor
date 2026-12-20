import { Suspense } from "react";
import { supabase } from "../lib/supabase";

type CarRow = {
  id: number;
  name: string;
  body_type: string | null;
  seats: number | null;
  image_url: string | null;
  brands: { name: string } | null;
  variants: { ex_showroom_price: number; fuel_type: string }[];
};

async function CarList() {
  const { data, error } = await supabase
    .from("cars")
    .select(
      "id, name, body_type, seats, image_url, brands(name), variants(ex_showroom_price, fuel_type)"
    )
    .order("name");

  if (error) {
    return <p className="text-red-600">Error: {error.message}</p>;
  }

  const cars = (data ?? []) as unknown as CarRow[];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cars.map((car) => {
        const prices = car.variants.map((v) => v.ex_showroom_price);
        const minPrice = prices.length ? Math.min(...prices) : null;
        const fuels = [...new Set(car.variants.map((v) => v.fuel_type))];

        return (
          <div key={car.id} className="rounded-xl border p-5 shadow-sm">
            <div className="mb-3 flex h-32 items-center justify-center rounded bg-gray-100 text-gray-400">
              {car.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={car.image_url} alt={car.name} className="h-full object-contain" />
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
          </div>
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