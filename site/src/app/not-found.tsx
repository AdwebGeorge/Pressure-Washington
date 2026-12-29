import SceneHero from "@/components/SceneHero";
import { pageScripts } from "@/scene/scripts";

export default function NotFound() {
  return (
    <SceneHero
      wash="deck"
      script={pageScripts.lost}
      poster="/scenes/deck-cleaning.jpg"
      alt="A 3D model of a back yard with a weathered deck"
      title="This page has been washed away"
      lead="The link is old or mistyped. Have a go at the deck while you're here."
      cta={{ href: "/", label: "Back to the home page" }}
    />
  );
}
