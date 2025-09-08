"use client";
import SingleClientDetails from "@/components/Clients/ClientDetailsPage/SingleClientDetails";
import { useParams } from "next/navigation";

export default function ClientPage() {
  const params = useParams();
  const clientName = decodeURIComponent(params.clientName as string);
  return <SingleClientDetails clientName={clientName} />;
}
