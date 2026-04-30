import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';

interface MetricCardProps {
  title: string;
  value: number;
  goal: number;
  icon: React.ReactNode;
  color: string;
  unit: string;
}

export default function MetricCard({ title, value, goal, icon, color, unit }: MetricCardProps) {
  const percentage = Math.min((value / goal) * 100, 100);
  
  const colorClasses: Record<string, string> = {
    blue: 'text-blue-600 bg-blue-50',
    cyan: 'text-cyan-600 bg-cyan-50',
    orange: 'text-orange-600 bg-orange-50',
    purple: 'text-purple-600 bg-purple-50',
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
          <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
            {icon}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{value}</span>
            <span className="text-sm text-gray-500">/ {goal} {unit}</span>
          </div>
          <Progress value={percentage} className="h-2" />
          <p className="text-xs text-gray-500">
            {percentage.toFixed(0)}% of daily goal
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
