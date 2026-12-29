import { useHomepageSection } from "@/lib/cms/usePublic";
import { copy, sectionVisible } from "@/lib/cms/refresh";
import { Go } from "./Transition";

export function Statement() {
  const section = useHomepageSection("services");
  if (!sectionVisible(section)) return null;
  return (
    <section className="state paper" data-head="light">
      <h2>{copy(section?.heading, "From the first sketch to the festival gates")}</h2>
      <div>
        <p>{copy(section?.body, "TWC is an independent creative and marketing agency. We name brands, design their packaging, shoot their campaigns, run their social and paid media, put on their events and market their restaurants and resorts. One team does all of it, and works as part of yours.")}</p>
        <div className="actions"><Go to="/services" className="button is-solid">What we do</Go><Go to="/about" className="button">Who we are</Go></div>
      </div>
    </section>
  );
}
