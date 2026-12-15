import ServicePage, { serviceMetadata } from "@/components/service/ServicePage";

export const metadata = serviceMetadata("driveway-cleaning");

export default function Page() {
  return <ServicePage slug="driveway-cleaning" seed={15} />;
}
