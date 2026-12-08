import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

// The statistics of the default layout: a label, the figure, and one mono line of
// context. The cells sit on the panel colour, ruled apart by 1px gaps over the border
// colour. No icon, badge or sparkline; only a change for the worse is coloured.
const stats = [
    { label: 'Orders', value: '5,868', change: '+18%', worse: false },
    { label: 'Sales', value: '$96,850', change: '-5%', worse: true },
    { label: 'Profit', value: '$82,906', change: '+12%', worse: false },
    { label: 'Expenses', value: '$14,653', change: '-3%', worse: false },
];

const StatisticsCard = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 w-full">
            <Card className="grid gap-px bg-border py-0 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((s) => (
                    <div key={s.label} className="flex flex-col gap-2 bg-(--panel,var(--sidebar)) p-4">
                        <h3 className="text-sm text-muted-foreground">{s.label}</h3>
                        <p className="text-2xl font-medium tabular-nums">{s.value}</p>
                        <p className="font-mono text-xs text-muted-foreground">
                            <span className={cn(s.worse && 'text-destructive')}>{s.change}</span> vs previous 7 days
                        </p>
                    </div>
                ))}
            </Card>
        </div>
    );
};

export default StatisticsCard;
