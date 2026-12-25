import { supabase } from "./supabase";

export type Offer = {
  id: number;
  title: string;
  discount_amount: number;
  valid_till: string;
};

export type Stock = {
  id: number;
  colour: string;
  status: string;
  waiting_days: number;
};

export type Variant = {
  id: number;
  name: string;
  fuel_type: string;
  transmission: string | null;
  ex_showroom_price: number;
  engine_cc: number | null;
  mileage: number | null;
  power_bhp: number | null;
  boot_litres: number | null;
  ground_clearance_mm: number | null;
  safety_rating: number | null;
  features: string[];
  offers: Offer[];
  stock_status: Stock[];
};

export type CarListItem = {
  id: number;
  name: string;
  body_type: string | null;
  seats: number | null;
  image_url: string | null;
  brands: { name: string } | null;
  variants: { ex_showroom_price: number; fuel_type: string }[];
};

export type CarDetail = {
  id: number;
  name: string;
  body_type: string | null;
  seats: number | null;
  description: string | null;
  image_url: string | null;
  brands: { name: string } | null;
  variants: Variant[];
};

export async function getCars(): Promise<CarListItem[]> {
  const { data, error } = await supabase
    .from("cars")
    .select(
      "id, name, body_type, seats, image_url, brands(name), variants(ex_showroom_price, fuel_type)"
    )
    .order("name");
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as CarListItem[];
}

export async function getCarById(id: number): Promise<CarDetail | null> {
  const { data, error } = await supabase
    .from("cars")
    .select(
      "id, name, body_type, seats, description, image_url, brands(name), variants(*, offers(*), stock_status(*))"
    )
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as unknown as CarDetail | null;
}