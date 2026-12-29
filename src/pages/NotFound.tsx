import { useEffect } from "react";
import { Shell } from "@/components/site/Shell";
import { Go } from "@/components/site/Transition";
import { applySeo } from "@/lib/cms/usePublic";

export default function NotFound() {
  useEffect(() => applySeo({ title: "Page not found | Tipple Works Co.", description: "This page does not exist.", canonical: "https://www.tippleworks.com/", indexable: false }), []);
  return (
    <Shell invite={false}>
      <section className="missing" data-head="light" data-flat="">
        <h1>Nothing on this page.</h1>
        <p>The link may be old or mistyped. The work is a better place to start.</p>
        <div className="actions"><Go to="/work" className="button is-solid">View our work</Go><Go to="/" className="button">Return home</Go></div>
      </section>
    </Shell>
  );
}
