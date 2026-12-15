import ServicePage, { serviceMetadata } from "@/components/service/ServicePage";

export const metadata = serviceMetadata("gutter-cleaning");

export default function Page() {
  return <ServicePage slug="gutter-cleaning" seed={31} />;
}
