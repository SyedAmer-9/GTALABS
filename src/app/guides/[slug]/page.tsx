import type { Metadata } from "next";
import GuideDetailClient from "./GuideDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, " ")} — GTA Guide`,
    description: "GTA guide on Los Santos Hub.",
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <GuideDetailClient slug={slug} />;
}
