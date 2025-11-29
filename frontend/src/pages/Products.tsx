// src/pages/Products.tsx
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";

const MOCK_PRODUCTS = [
  { sku: "P-001", name: "Madera Pino 2x3", category: "Dimensional", price: "$2.500" },
  { sku: "P-002", name: "Tablero OSB 18mm", category: "Tableros", price: "$12.900" },
  { sku: "P-003", name: "Madera Nativa 1x4", category: "Nativa", price: "$4.800" },
];

export default function ProductsPage() {
  return (
    <DashboardLayout>
      <Card>
        <CardHeader className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Productos</CardTitle>
            <p className="text-sm text-muted-foreground">
              Catálogo de productos de la empresa.
            </p>
          </div>
          <div className="flex gap-2">
            <Input placeholder="Buscar por nombre o SKU..." className="w-56" />
            <Button>Nuevo producto</Button>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead className="text-right">Precio</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_PRODUCTS.map((p) => (
                <TableRow key={p.sku}>
                  <TableCell>{p.sku}</TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell className="text-right">{p.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
