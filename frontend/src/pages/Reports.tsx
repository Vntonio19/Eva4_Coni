// src/pages/Reports.tsx
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const MOCK_REPORT = [
  { branch: "Central", sales: 120, total: "$8.500.000" },
  { branch: "Norte", sales: 64, total: "$3.200.000" },
  { branch: "Sur", sales: 48, total: "$2.900.000" },
];

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex items-center justify-between gap-4">
            <div>
              <CardTitle>Reporte de ventas por sucursal</CardTitle>
              <p className="text-sm text-muted-foreground">
                Datos de ejemplo listos para conectar con la API real.
              </p>
            </div>
            <div className="flex gap-2">
              <Input type="date" className="w-40" />
              <Input type="date" className="w-40" />
              <Button>Aplicar rango</Button>
            </div>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sucursal</TableHead>
                  <TableHead className="text-right">Ventas</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_REPORT.map((row) => (
                  <TableRow key={row.branch}>
                    <TableCell>{row.branch}</TableCell>
                    <TableCell className="text-right">{row.sales}</TableCell>
                    <TableCell className="text-right">{row.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
