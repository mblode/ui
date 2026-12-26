import { Alert, AlertDescription, AlertTitle } from "@/registry/default/ui/alert";

interface CalloutProps {
  children?: React.ReactNode;
  icon?: string;
  title?: string;
}

export function Callout({ title, children, icon, ...props }: CalloutProps) {
  return (
    <Alert className="my-6" {...props}>
      {icon && <span className="mr-4 text-2xl">{icon}</span>}
      {title && <AlertTitle>{title}</AlertTitle>}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}
