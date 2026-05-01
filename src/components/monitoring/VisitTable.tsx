import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Visit } from "@/types";

export function VisitTable({ visits }: { visits: Visit[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Sana</TableHead>
          <TableHead>Oila ID</TableHead>
          <TableHead>Xodim ID</TableHead>
          <TableHead>Holat</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {visits.map((visit) => (
          <TableRow key={visit.id}>
            <TableCell>{visit.date}</TableCell>
            <TableCell>{visit.familyId}</TableCell>
            <TableCell>{visit.employeeId}</TableCell>
            <TableCell>
              <Badge variant={visit.status === "submitted" ? "default" : "secondary"}>
                {visit.status === "submitted" ? "Topshirildi" : "Ko'rib chiqilmoqda"}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
