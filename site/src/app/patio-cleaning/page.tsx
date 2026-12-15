import ServicePage, { serviceMetadata } from "@/components/service/ServicePage";

export const metadata = serviceMetadata("patio-cleaning");

export default function Page() {
  return <ServicePage slug="patio-cleaning" seed={19} />;
}
