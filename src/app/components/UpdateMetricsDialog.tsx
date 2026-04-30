import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Plus } from 'lucide-react';

interface Metrics {
  steps: number;
  water: number;
  calories: number;
  sleep: number;
}

interface UpdateMetricsDialogProps {
  currentMetrics: Metrics;
  onUpdate: (metrics: Metrics) => void;
}

export default function UpdateMetricsDialog({ currentMetrics, onUpdate }: UpdateMetricsDialogProps) {
  const [open, setOpen] = useState(false);
  const [metrics, setMetrics] = useState(currentMetrics);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(metrics);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Update Metrics
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Today's Metrics</DialogTitle>
          <DialogDescription>
            Enter your daily health and fitness metrics
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="steps">Steps</Label>
            <Input
              id="steps"
              type="number"
              min="0"
              value={metrics.steps}
              onChange={(e) => setMetrics({ ...metrics, steps: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="water">Water Intake (glasses)</Label>
            <Input
              id="water"
              type="number"
              min="0"
              value={metrics.water}
              onChange={(e) => setMetrics({ ...metrics, water: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="calories">Calories Burned (kcal)</Label>
            <Input
              id="calories"
              type="number"
              min="0"
              value={metrics.calories}
              onChange={(e) => setMetrics({ ...metrics, calories: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sleep">Sleep Hours</Label>
            <Input
              id="sleep"
              type="number"
              min="0"
              max="24"
              step="0.5"
              value={metrics.sleep}
              onChange={(e) => setMetrics({ ...metrics, sleep: parseFloat(e.target.value) || 0 })}
            />
          </div>
          <Button type="submit" className="w-full">Save Metrics</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
