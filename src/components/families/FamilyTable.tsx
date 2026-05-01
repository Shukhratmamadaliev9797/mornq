import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Family } from "@/types";

const statusStyles: Record<Family["status"], string> = {
  active: "bg-blue-100 text-blue-700",
  "at-risk": "bg-amber-100 text-amber-700",
  inactive: "bg-zinc-100 text-zinc-700",
};

export function FamilyTable({ families }: { families: Family[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Oila boshlig’i</TableHead>
          <TableHead>A’zolar</TableHead>
          <TableHead>Manzil</TableHead>
          <TableHead>Holat</TableHead>
          <TableHead className="text-right">Amal</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {families.map((family) => (
          <TableRow key={family.id}>
            <TableCell className="font-medium">{family.headName}</TableCell>
            <TableCell>{family.membersCount}</TableCell>
            <TableCell>{family.address}</TableCell>
            <TableCell>
              <Badge className={statusStyles[family.status]}>{family.status}</Badge>
            </TableCell>
            <TableCell className="text-right">
              <Link className={buttonVariants({ variant: "outline", size: "sm" })} href={`/families/${family.id}`}>
                Ko’rish
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
