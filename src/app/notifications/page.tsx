import { MoreHorizontal } from "lucide-react";

import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { notifications } from "@/constants/mock-data";

export default function NotificationsPage() {
  const typeLabel: Record<string, string> = {
    warning: "Ogohlantirish",
    success: "Muvaffaqiyat",
  };

  return (
    <AppShell>
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Bildirishnomalar</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {notifications.map((item) => (
            <div key={item.id} className="flex items-start justify-between rounded-lg border bg-white p-3">
              <div className="space-y-1">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.message}</p>
                <Badge variant={item.read ? "secondary" : "default"}>{typeLabel[item.type] ?? item.type}</Badge>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" />}>
                  <MoreHorizontal className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>O’qilgan deb belgilash</DropdownMenuItem>
                  <DropdownMenuItem>Arxivlash</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
