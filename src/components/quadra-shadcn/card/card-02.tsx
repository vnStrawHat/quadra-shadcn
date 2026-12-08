import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

// A card of the default layout that ranks a list with thin bars: a 32px header with its
// period at the right, a body on the panel colour. A bar stays neutral until it means
// something: amber from 75%, red from 90%.
const budgets = [
    { name: "billing", spent: 100 },
    { name: "notifications", spent: 94 },
    { name: "checkout", spent: 82 },
    { name: "search", spent: 60 },
    { name: "api-gateway", spent: 36 },
    { name: "analytics-ingest", spent: 28 },
];

const tone = (value: number) =>
    value >= 90
        ? "[&_[data-slot=progress-indicator]]:bg-destructive"
        : value >= 75
            ? "[&_[data-slot=progress-indicator]]:bg-amber-500"
            : "[&_[data-slot=progress-indicator]]:bg-muted-foreground/60";

const ErrorBudgetCard = () => {
    return (
        <div className="max-w-sm mx-auto px-4 w-full">
            <Card className="bg-(--panel,var(--sidebar)) pt-0">
                <CardHeader className="h-8 content-center items-center border-b bg-card py-0 [.border-b]:pb-0">
                    <CardTitle className="text-sm">Error budget spent</CardTitle>
                    <CardAction className="row-span-1 self-center font-mono text-xs text-muted-foreground">
                        30 days
                    </CardAction>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    {budgets.map((b) => (
                        <Progress key={b.name} value={b.spent} className={cn("gap-2", tone(b.spent))}>
                            <ProgressLabel className="font-mono text-xs font-normal">{b.name}</ProgressLabel>
                            <ProgressValue className="font-mono text-xs">{() => `${b.spent}%`}</ProgressValue>
                        </Progress>
                    ))}
                    <p className="text-xs text-muted-foreground">
                        The six worst of 12 services. At 100% a service has spent its budget and should freeze risky deploys.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default ErrorBudgetCard;
