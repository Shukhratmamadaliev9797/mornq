import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Task } from "@/types";

const priorityStyles: Record<Task["priority"], string> = {
  low: "bg-zinc-100 text-zinc-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-red-100 text-red-700",
};

const priorityLabel: Record<Task["priority"], string> = {
  low: "Past",
  medium: "O'rta",
  high: "Yuqori",
};

const statusLabel: Record<Task["status"], string> = {
  todo: "Rejada",
  "in-progress": "Jarayonda",
  done: "Bajarilgan",
};

export function TaskTable({ tasks }: { tasks: Task[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Sarlavha</TableHead>
          <TableHead>Muddat</TableHead>
          <TableHead>Ustuvorlik</TableHead>
          <TableHead>Holat</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell className="font-medium">{task.title}</TableCell>
            <TableCell>{task.dueDate}</TableCell>
            <TableCell>
              <Badge className={priorityStyles[task.priority]}>{priorityLabel[task.priority]}</Badge>
            </TableCell>
            <TableCell>{statusLabel[task.status]}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
