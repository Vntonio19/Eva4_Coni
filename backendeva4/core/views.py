from django.shortcuts import render
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from users.permissions import IsAdminCliente, IsGerente, IsSuperAdmin, IsVendedor
from django.db.models import F, Count, Sum
from django.utils.dateparse import parse_date

from .models import Product, Branch, Supplier, Inventory, Sale, Order, SaleItem
from .serializers import (
    ProductSerializer, BranchSerializer,
    SupplierSerializer, InventorySerializer,
    SaleSerializer, OrderSerializer
)

# ==========================================================
# PRODUCTOS
# ==========================================================
class ProductListCreateView(generics.ListCreateAPIView):
    queryset = Product.objects.all().order_by("id")
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]
    filterset_fields = ["category"]
    search_fields = ["name", "sku"]
    ordering_fields = ["price", "name"]


class ProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]


# ==========================================================
# PROVEEDORES
# ==========================================================
class SupplierListCreateView(generics.ListCreateAPIView):
    queryset = Supplier.objects.all().order_by("id")
    serializer_class = SupplierSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]


class SupplierDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]


# ==========================================================
# SUCURSALES
# ==========================================================
class BranchListCreateView(generics.ListCreateAPIView):
    queryset = Branch.objects.all().order_by("id")
    serializer_class = BranchSerializer
    permission_classes = [IsAuthenticated]


class BranchDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Branch.objects.all()
    serializer_class = BranchSerializer
    permission_classes = [IsAuthenticated]


# ==========================================================
# INVENTARIO
# ==========================================================
class InventoryListCreateView(generics.ListCreateAPIView):
    queryset = Inventory.objects.select_related("product", "branch").all()
    serializer_class = InventorySerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]
    filterset_fields = ["branch", "product"]
    search_fields = ["product__name", "product__sku"]
    ordering_fields = ["stock", "reorder_point"]


class InventoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Inventory.objects.select_related("product", "branch")
    serializer_class = InventorySerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]


# ==========================================================
# VENTAS
# ==========================================================
class SaleCreateView(generics.ListCreateAPIView):
    queryset = Sale.objects.select_related("branch", "user").all()
    serializer_class = SaleSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsVendedor]
    filterset_fields = ["branch", "user", "payment_method"]
    search_fields = ["items__product__name"]
    ordering_fields = ["created_at", "total"]


# ==========================================================
# ÓRDENES ECOMMERCE
# ==========================================================
class OrderCreateView(generics.ListCreateAPIView):
    queryset = Order.objects.all().order_by("-created_at")
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]
    filterset_fields = ["status"]
    search_fields = ["customer_name", "customer_email"]
    ordering_fields = ["created_at", "total"]


class OrderStatusUpdateView(generics.UpdateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente]

    def patch(self, request, *args, **kwargs):
        order = self.get_object()
        new_status = request.data.get("status")

        if new_status not in ["pendiente", "enviado", "entregado"]:
            return Response({"error": "Estado inválido"}, status=400)

        order.status = new_status
        order.save()
        return Response({"status": order.status})


# ==========================================================
# REPORTES
# ==========================================================
# REPORTE 1: Productos con stock crítico
class LowStockReportView(APIView):
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente | IsGerente]

    def get(self, request):
        low = Inventory.objects.select_related("product", "branch") \
                .filter(stock__lte=F("reorder_point"))

        data = InventorySerializer(low, many=True).data
        return Response({"low_stock": data})


# REPORTE 2: Ventas agrupadas por sucursal
class SalesByBranchReportView(APIView):
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente | IsGerente]

    def get(self, request):
        ventas = (
            Sale.objects.select_related("branch")
            .values("branch__id", "branch__name")
            .annotate(
                total_ventas=Count("id"),
                total_monto=Sum("total")
            )
            .order_by("branch__name")
        )
        return Response({"ventas_por_sucursal": ventas})


# REPORTE 3: Ventas por rango de fechas
class SalesByDateReportView(APIView):
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente | IsGerente]

    def get(self, request):

        start = request.GET.get("start")
        end = request.GET.get("end")

        if not start or not end:
            return Response(
                {"error": "Debes enviar parámetros start y end en formato YYYY-MM-DD"},
                status=400
            )

        start_date = parse_date(start)
        end_date = parse_date(end)

        if not start_date or not end_date:
            return Response({"error": "Formato de fecha inválido"}, status=400)

        ventas = (
            Sale.objects.select_related("branch")
            .filter(created_at__date__range=[start_date, end_date])
            .values("id", "branch__name", "total", "created_at")
            .order_by("created_at")
        )

        return Response({"ventas_por_fecha": ventas})


# REPORTE 4: Top 5 productos más vendidos
class TopSellingProductsReportView(APIView):
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente | IsGerente]

    def get(self, request):
        productos = (
            SaleItem.objects
            .select_related("product")
            .values(
                "product__id",
                "product__name",
                "product__category",
            )
            .annotate(
                total_vendido=Sum("quantity"),
                ingresos_totales=Sum(F("quantity") * F("price"))
            )
            .order_by("-total_vendido")[:5]
        )

        return Response({"top_productos": productos})


# REPORTE 5: Valor total del inventario
class InventoryValueReportView(APIView):
    permission_classes = [IsAuthenticated, IsSuperAdmin | IsAdminCliente | IsGerente]

    def get(self, request):
        inventario = (
            Inventory.objects.select_related("product", "branch")
            .values(
                "product__id",
                "product__name",
                "product__cost",
                "branch__name",
                "stock",
            )
            .annotate(
                valor_total=F("stock") * F("product__cost")
            )
            .order_by("product__name")
        )

        return Response({"inventario_valorizado": inventario})
