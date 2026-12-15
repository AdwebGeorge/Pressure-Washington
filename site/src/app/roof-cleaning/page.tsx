import ServicePage, { serviceMetadata } from "@/components/service/ServicePage";

export const metadata = serviceMetadata("roof-cleaning");

export default function Page() {
  return <ServicePage slug="roof-cleaning" seed={11} />;
}
