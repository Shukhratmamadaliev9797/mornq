import { AlertTriangle, Clock3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DelayedTask = { code: string; title: string; delay: string };

export function DelayedTasksCard({ count, tasks }: { count: number; tasks: DelayedTask[] }) {
  return (
    <Card className="border-red-200 bg-red-50/40 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-700">
          <AlertTriangle className="h-5 w-5" /> Kechikkan vazifalar ({count})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasks.map((task) => (
          <div key={task.code} className="rounded-lg border-l-4 border-red-500 bg-white p-3 shadow-sm">
            <p className="text-xs font-bold text-muted-foreground">{task.code}</p>
            <p className="text-sm font-medium">{task.title}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <Clock3 className="h-3.5 w-3.5" /> {task.delay}
            </p>
          </div>
        ))}
        <Button variant="ghost" className="w-full text-xs font-bold text-red-700">Barchasini ko&apos;rish</Button>
      </CardContent>
    </Card>
  );
}
