import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCarById } from "../../../lib/cars";

async function CarDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = await getCarById(Number(id));
  if (!car) notFound();

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <p className="text-sm text-gray-500">{car.brands?.name}</p>
      <h1 className="text-3xl font-bold">{car.name}</h1>
      <p className="mb-2 text-gray-600">
        {car.body_type} | {car.seats} seats
      </p>
      {car.description && <p className="mb-6">{car.description}</p>}

      <h2 className="mb-3 text-xl font-semibold">Variants</h2>
      <div className="space-y-4">
        {car.variants.map((v) => {
          const liveOffers = v.offers.filter((o) => o.valid_till >= today);
          return (
            <div key={v.id} className="rounded-xl border p-5 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">
                  {v.name}{" "}
                  <span className="text-sm font-normal text-gray-500">
                    {v.fuel_type} | {v.transmission}
                  </span>
                </h3>
                <p className="font-medium">
                  Rs. {v.ex_showroom_price.toLocaleString("en-IN")}{" "}
                  <span className="text-xs text-gray-500">(ex-showroom)</span>
                </p>
              </div>

              <p className="mt-2 text-sm text-gray-600">
                Mileage: {v.mileage ?? "-"} | Power: {v.power_bhp ?? "-"} bhp | Boot:{" "}
                {v.boot_litres ?? "-"} L | Ground clearance: {v.ground_clearance_mm ?? "-"} mm |
                Safety: {v.safety_rating ?? "-"} stars
              </p>

              {v.features.length > 0 && (
                <p className="mt-2 text-sm">Features: {v.features.join(", ")}</p>
              )}

              {liveOffers.map((o) => (
                <p key={o.id} className="mt-2 text-sm font-medium text-green-700">
                  Offer: {o.title}, Rs. {o.discount_amount.toLocaleString("en-IN")} off
                </p>
              ))}

              <div className="mt-2 text-sm">
                {v.stock_status.map((s) => (
                  <span key={s.id} className="mr-3">
                    {s.colour}: {s.status === "Ready Stock" ? "Ready stock" : `Waiting ${s.waiting_days} days`}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default function CarPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <Link href="/" className="mb-4 inline-block text-sm text-blue-600">
        &larr; Back to all cars
      </Link>
      <Suspense fallback={<p className="text-gray-500">Loading car...</p>}>
        <CarDetail params={params} />
      </Suspense>
    </main>
  );
}