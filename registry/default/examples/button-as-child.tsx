import Link from "next/link";

import { Button } from "@/registry/default/ui/button";

export const ButtonAsLink = () => (
  <Button render={<Link href="/docs/components" />}>Browse components</Button>
);
