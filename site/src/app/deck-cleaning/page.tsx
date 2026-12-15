import ServicePage, { serviceMetadata } from "@/components/service/ServicePage";

export const metadata = serviceMetadata("deck-cleaning");

export default function Page() {
  return <ServicePage slug="deck-cleaning" seed={23} />;
}
