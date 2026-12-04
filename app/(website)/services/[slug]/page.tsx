import ServiceDetail from "@/src/views/services/ServiceDetails";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  console.log("Service slug:", slug);

  return <ServiceDetail slug={slug} />;
}