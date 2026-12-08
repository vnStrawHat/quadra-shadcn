import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

// A card of the default layout: a 32px header on the card colour, ruled off from a body
// on the panel colour, and a footer as tall. A dot is coloured only when the state is
// not the healthy one.
const services = [
  { name: "api-gateway", health: "Healthy" },
  { name: "auth", health: "Healthy" },
  { name: "billing", health: "Degraded" },
  { name: "search", health: "Healthy" },
  { name: "checkout", health: "Healthy" },
  { name: "notifications", health: "Down" },
] as const;

const dot = {
  Healthy: "bg-muted-foreground/50",
  Degraded: "bg-amber-500",
  Down: "bg-destructive",
};

const ServiceHealthCard = () => {
  return (
    <div className="mx-auto w-full max-w-sm px-4">
      <Card className="bg-(--panel,var(--sidebar)) py-0">
        <CardHeader className="h-8 content-center items-center border-b bg-card py-0 [.border-b]:pb-0">
          <CardTitle className="text-sm">Service health</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-1">
          {services.map((s) => (
            <a
              key={s.name}
              href="#"
              className="flex h-8 items-center gap-2 rounded-md px-2 text-sm transition-colors hover:bg-muted"
            >
              <span className={cn("size-1.5 rounded-full", dot[s.health])} />
              <span className="font-mono text-xs">{s.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {s.health}
              </span>
            </a>
          ))}
        </CardContent>
        <CardFooter className="h-8 py-0">
          <Button
            variant="link"
            size="sm"
            className="px-0"
            nativeButton={false}
            render={<a href="#" />}
          >
            All services
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ServiceHealthCard;
