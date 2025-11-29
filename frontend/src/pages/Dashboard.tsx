// src/pages/Dashboard.tsx
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";

export default function DashboardPage() {
  const lowStock = [
    { product: "Madera Pino 2x3", branch: "Bodega Central", stock: 8 },
    { product: "Tablero OSB 18mm", branch: "Sucursal Norte", stock: 5 },
    { product: "Madera Nativa 1x4", branch: "Sucursal Sur", stock: 3 },
  ];

  const lastSales = [
    { id: "F-00123", branch: "Central", total: "$250.000" },
    { id: "F-00124", branch: "Central", total: "$180.500" },
    { id: "F-00125", branch: "Sur", total: "$320.900" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold mb-4">Resumen general</h2>
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle>Productos</CardTitle>
                <CardDescription>Registrados en el sistema</CardDescription>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">128</CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Stock total</CardTitle>
                <CardDescription>Unidades en todas las bodegas</CardDescription>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">
                12.540
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ventas (mes)</CardTitle>
                <CardDescription>Valor aproximado</CardDescription>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">
                $18.5M
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Órdenes en curso</CardTitle>
                <CardDescription>E-commerce y mostrador</CardDescription>
              </CardHeader>
              <CardContent className="text-3xl font-semibold">14</CardContent>
            </Card>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Stock crítico</CardTitle>
              <CardDescription>
                Productos por debajo del punto de reorden.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Producto</TableHead>
                    <TableHead>Sucursal</TableHead>
                    <TableHead className="text-right">Stock</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStock.map((item) => (
                    <TableRow key={item.product + item.branch}>
                      <TableCell>{item.product}</TableCell>
                      <TableCell>{item.branch}</TableCell>
                      <TableCell className="text-right">
                        {item.stock}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Últimas ventas</CardTitle>
              <CardDescription>Movimientos recientes</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Documento</TableHead>
                    <TableHead>Sucursal</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lastSales.map((sale) => (
                    <TableRow key={sale.id}>
                      <TableCell>{sale.id}</TableCell>
                      <TableCell>{sale.branch}</TableCell>
                      <TableCell className="text-right">
                        {sale.total}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
