"use client";

import { useId } from "react";

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePortal,
  AutocompletePositioner,
} from "@/registry/default/ui/autocomplete";

interface Project {
  id: string;
  name: string;
}

const projects: Project[] = [
  { id: "fern-co-brand-guidelines", name: "Fern & Co brand guidelines" },
  { id: "fern-co-packaging", name: "Fern & Co packaging" },
  { id: "halyard-annual-report", name: "Halyard annual report" },
  { id: "halyard-investor-site", name: "Halyard investor site" },
  { id: "halyard-onboarding-emails", name: "Halyard onboarding emails" },
  { id: "lumen-labs-design-system", name: "Lumen Labs design system" },
  { id: "lumen-labs-pricing-page", name: "Lumen Labs pricing page" },
  { id: "lumen-labs-product-film", name: "Lumen Labs product film" },
  { id: "northwind-contact-form", name: "Northwind contact form" },
  { id: "northwind-homepage", name: "Northwind homepage" },
  { id: "northwind-product-photography", name: "Northwind product photography" },
  { id: "northwind-redesign", name: "Northwind redesign" },
  { id: "northwind-store-locator", name: "Northwind store locator" },
];

export const AutocompleteDemo = () => {
  const id = useId();

  return (
    <div className="w-full">
      <Autocomplete items={projects} itemToStringValue={(project: Project) => project.name}>
        <label className="flex flex-col gap-2 font-medium text-sm" htmlFor={id}>
          Project
          <AutocompleteInput id={id} placeholder="Start typing, such as “site”" />
        </label>

        <AutocompletePortal>
          <AutocompletePositioner sideOffset={4}>
            <AutocompletePopup>
              <AutocompleteEmpty>No project by that name.</AutocompleteEmpty>
              <AutocompleteList>
                {(project: Project) => (
                  <AutocompleteItem key={project.id} value={project}>
                    {project.name}
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompletePopup>
          </AutocompletePositioner>
        </AutocompletePortal>
      </Autocomplete>
    </div>
  );
};
