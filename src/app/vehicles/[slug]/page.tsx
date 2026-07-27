import type { Metadata } from "next";
import VehicleDetailClient from "./VehicleDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, " ")} — GTA Vehicle`,
    description: "GTA vehicle stats and details on Los Santos Hub.",
  };
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <VehicleDetailClient slug={slug} />;
}
