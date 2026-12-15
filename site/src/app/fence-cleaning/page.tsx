import ServicePage, { serviceMetadata } from "@/components/service/ServicePage";

export const metadata = serviceMetadata("fence-cleaning");

export default function Page() {
  return <ServicePage slug="fence-cleaning" seed={27} />;
}
