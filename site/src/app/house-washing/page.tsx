import ServicePage, { serviceMetadata } from "@/components/service/ServicePage";

export const metadata = serviceMetadata("house-washing");

export default function Page() {
  return <ServicePage slug="house-washing" seed={7} />;
}
