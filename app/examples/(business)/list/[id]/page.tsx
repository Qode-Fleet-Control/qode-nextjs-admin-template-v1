import DetailExample from "@/app/examples/_components/DetailExample";

export default function Page({ params }: { params: { id: string } }) {
  return <DetailExample id={params.id} />;
}
