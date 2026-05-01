import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Action = { employee: string; initials: string; action: string; object: string; time: string; status: string };

export function RecentActionsTable({ rows }: { rows: Action[] }) {
  return (
    <Card className="col-span-12 lg:col-span-8 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Oxirgi amallar</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Xodim</TableHead><TableHead>Amal turi</TableHead><TableHead>Obyekt</TableHead><TableHead>Vaqt</TableHead><TableHead>Holat</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={`${row.employee}-${row.time}`}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-bold">{row.initials}</span>
                    <span className="font-medium">{row.employee}</span>
                  </div>
                </TableCell>
                <TableCell>{row.action}</TableCell>
                <TableCell>{row.object}</TableCell>
                <TableCell className="text-muted-foreground">{row.time}</TableCell>
                <TableCell><Badge variant="secondary">{row.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
