from rest_framework import serializers
from .models import Product, Branch, Supplier, Inventory, Sale, SaleItem, Order, OrderItem
from django.db.models import F
import re

def validar_rut_chileno(rut):
    rut = rut.replace(".", "").replace("-", "").upper()
    if len(rut) < 2:
        return False

    cuerpo, dv = rut[:-1], rut[-1]

    if not cuerpo.isdigit():
        return False

    suma, mult = 0, 2

    for c in reversed(cuerpo):
        suma += int(c) * mult
        mult = 2 if mult == 7 else mult + 1

    resto = suma % 11
    dv_calc = 11 - resto

    dv_calc = "0" if dv_calc == 11 else "K" if dv_calc == 10 else str(dv_calc)
    return dv == dv_calc


# ==========================
# PRODUCT SERIALIZER
# ==========================
class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("El precio no puede ser negativo")
        return value


# ==========================
# BRANCH SERIALIZER
# ==========================
class BranchSerializer(serializers.ModelSerializer):
    class Meta:
        model = Branch
        fields = "__all__"


# ==========================
# SUPPLIER SERIALIZER
# ==========================
class SupplierSerializer(serializers.ModelSerializer):
    class Meta:
        model = Supplier
        fields = "__all__"

    def validate_rut(self, value):
        if not validar_rut_chileno(value):
            raise serializers.ValidationError("El RUT ingresado no es válido.")
        return value


# ==========================
# INVENTORY SERIALIZER
# ==========================
class InventorySerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    branch = BranchSerializer(read_only=True)

    product_id = serializers.IntegerField(write_only=True)
    branch_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Inventory
        fields = [
            "id",
            "product",
            "branch",
            "product_id",
            "branch_id",
            "stock",
            "reorder_point"
        ]

    def update(self, instance, validated_data):

        # Validación stock
        if "stock" in validated_data and validated_data["stock"] < 0:
            raise serializers.ValidationError("El stock no puede ser negativo")

        # Optimizado:
        # solo cambiamos relaciones si vienen en validated_data
        if "product_id" in validated_data:
            instance.product = Product.objects.get(id=validated_data.pop("product_id"))

        if "branch_id" in validated_data:
            instance.branch = Branch.objects.get(id=validated_data.pop("branch_id"))

        return super().update(instance, validated_data)


# ==========================
# SALE SERIALIZER
# ==========================
class SaleItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = SaleItem
        fields = ["product", "quantity", "price"]


class SaleSerializer(serializers.ModelSerializer):
    items = SaleItemSerializer(many=True)

    class Meta:
        model = Sale
        fields = ["id", "branch", "user", "payment_method", "total", "created_at", "items"]
        read_only_fields = ["id", "total", "created_at"]

    def create(self, validated_data):
        items_data = validated_data.pop("items")

        sale = Sale.objects.create(total=0, **validated_data)
        total = 0

        for item in items_data:

            qty = item["quantity"]
            price = item["price"]
            product = item["product"]

            # ❗OPTIMIZADO: una sola query con select_related
            try:
                inv = Inventory.objects.select_related("product", "branch").get(
                    product=product,
                    branch=sale.branch
                )
            except Inventory.DoesNotExist:
                raise serializers.ValidationError(f"No hay inventario para {product.name}")

            # Validar stock
            if inv.stock < qty:
                raise serializers.ValidationError(
                    f"Stock insuficiente para {inv.product.name}. Disponible {inv.stock}"
                )

            # Actualizar stock
            inv.stock -= qty
            inv.save()

            # Guardar item
            SaleItem.objects.create(sale=sale, **item)
            total += qty * price

        sale.total = total
        sale.save()

        return sale


# ==========================
# ORDER SERIALIZER
# ==========================
class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["product", "quantity", "price"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = ["id", "customer_name", "customer_email", "status", "total", "items", "created_at"]
        read_only_fields = ["id", "status", "total", "created_at"]

    def validate_customer_email(self, value):
        if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', value):
            raise serializers.ValidationError("Ingrese un correo electrónico válido.")
        return value

    def create(self, validated_data):
        items_data = validated_data.pop("items")
        order = Order.objects.create(status="pendiente", **validated_data)

        total = 0

        for item in items_data:
            product = item["product"]
            qty = item["quantity"]
            price = item["price"]

            # ❗OPTIMIZADO: buscar inventario rápido
            try:
                inv = Inventory.objects.select_related("product").get(product=product)
            except Inventory.DoesNotExist:
                raise serializers.ValidationError(
                    f"El producto '{product.name}' no tiene inventario."
                )

            # stock
            if inv.stock < qty:
                raise serializers.ValidationError(
                    f"Stock insuficiente de '{product.name}'. Disponible {inv.stock}"
                )

            # descontar stock
            inv.stock -= qty
            inv.save()

            total += qty * price
            OrderItem.objects.create(order=order, **item)

        order.total = total
        order.save()

        return order
