import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AnalyticsTabs() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Umumiy</TabsTrigger>
        <TabsTrigger value="trends">Trendlar</TabsTrigger>
        <TabsTrigger value="performance">Samaradorlik</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Card className="mt-4 shadow-sm">
          <CardHeader>
            <CardTitle>Umumiy ko’rsatkichlar</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Stitch konvertatsiyasidan grafik komponentlarini shu yerga joylang.</CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="trends">
        <Card className="mt-4 shadow-sm">
          <CardContent className="p-6 text-sm text-muted-foreground">Trend grafiklari uchun joy.</CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="performance">
        <Card className="mt-4 shadow-sm">
          <CardContent className="p-6 text-sm text-muted-foreground">Samaradorlik grafiklari uchun joy.</CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
