import { useMemo } from "react";
import { capabilities, type Capability } from "@/data/capabilities";
import { useServices } from "@/lib/cms/usePublic";

export function useCapabilities(): Capability[] {
  const edited = useServices();
  return useMemo(() => {
    if (!edited) return capabilities;
    return edited.map((row, index) => {
      const match = capabilities.find((item) => item.slug === row.slug || item.title === row.title) ?? capabilities[index % capabilities.length];
      return { slug: row.slug, title: row.title, description: row.description, items: row.items.map((item) => item.name), image: match.image, group: match.group };
    });
  }, [edited]);
}
