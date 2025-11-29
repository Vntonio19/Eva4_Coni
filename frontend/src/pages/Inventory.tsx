// src/pages/Inventory.tsx
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";

const MOCK_INVENTORY = [
  { branch: "Central", product: "Madera Pino 2x3", stock: 320, reorder: 80 },
  { branch: "Norte", product: "Tablero OSB 18mm", stock: 54, reorder: 40 },
  { branch: "Sur", product: "Madera Nativa 1x4", stock: 18, reorder: 25 },
];

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <Card>
        <CardHeader className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Inventario</CardTitle>
            <p className="text-sm text-muted-foreground">
              Stock disponible por sucursal y producto.
            </p>
          </div>
          <Input placeholder="Filtrar por sucursal o producto..." className="w-72" />
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sucursal</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead className="text-right">Punto de reorden</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_INVENTORY.map((row) => (
                <TableRow key={row.branch + row.product}>
                  <TableCell>{row.branch}</TableCell>
                  <TableCell>{row.product}</TableCell>
                  <TableCell className="text-right">{row.stock}</TableCell>
                  <TableCell className="text-right">{row.reorder}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
