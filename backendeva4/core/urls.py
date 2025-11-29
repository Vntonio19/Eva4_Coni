from django.urls import path
from .views import (
    ProductListCreateView, ProductDetailView,
    SupplierListCreateView, SupplierDetailView,
    BranchListCreateView, BranchDetailView,
    InventoryListCreateView, InventoryDetailView, 
    SaleCreateView, OrderCreateView, OrderStatusUpdateView,
    LowStockReportView, SalesByBranchReportView,
    SalesByDateReportView, TopSellingProductsReportView,
    InventoryValueReportView
)

urlpatterns = [

    # ----------------------------
    # PRODUCTOS
    # ----------------------------
    path("products/", ProductListCreateView.as_view(), name="product-list"),
    path("products/<int:pk>/", ProductDetailView.as_view(), name="product-detail"),

    # ----------------------------
    # PROVEEDORES
    # ----------------------------
    path("suppliers/", SupplierListCreateView.as_view(), name="supplier-list"),
    path("suppliers/<int:pk>/", SupplierDetailView.as_view(), name="supplier-detail"),

    # ----------------------------
    # SUCURSALES
    # ----------------------------
    path("branches/", BranchListCreateView.as_view(), name="branch-list"),
    path("branches/<int:pk>/", BranchDetailView.as_view(), name="branch-detail"),

    # ----------------------------
    # INVENTARIO
    # ----------------------------
    path("inventory/", InventoryListCreateView.as_view(), name="inventory-list"),
    path("inventory/<int:pk>/", InventoryDetailView.as_view(), name="inventory-detail"),

    # ----------------------------
    # VENTAS Y ÓRDENES
    # ----------------------------
    path("sales/", SaleCreateView.as_view(), name="sales"),
    path("orders/", OrderCreateView.as_view(), name="orders"),
    path("orders/<int:pk>/status/", OrderStatusUpdateView.as_view(), name="order-status"),

    # ----------------------------
    # REPORTES
    # ----------------------------
    path("reports/low-stock/", LowStockReportView.as_view(), name="report-low-stock"),
    path("reports/sales-by-branch/", SalesByBranchReportView.as_view(), name="report-sales-branch"),
    path("reports/sales-by-date/", SalesByDateReportView.as_view(), name="report-sales-date"),
    path("reports/top-products/", TopSellingProductsReportView.as_view(), name="report-top-products"),
    path("reports/inventory-value/", InventoryValueReportView.as_view(), name="report-inventory-value"),

]
