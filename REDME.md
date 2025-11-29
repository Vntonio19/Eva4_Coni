# 🛒 Sistema de Inventario, Ventas y E-Commerce (Django REST Framework)

Proyecto desarrollado con **Django 5.2 + Django REST Framework**, que implementa:

- Gestión de productos  
- Stock por sucursal  
- Proveedores  
- Ventas locales  
- Órdenes e-commerce  
- Reportes gerenciales  
- Sistema de autenticación con JWT  
- Roles y permisos personalizados  

---

## Tecnologías Utilizadas

- Python 3.12  
- Django 5.2  
- Django REST Framework  
- JWT Authentication (SimpleJWT)  
- PostgreSQL  
- Thunder Client / Postman para pruebas  

---
##

Usar una terminal pare el backend y otra para el Frontend

##  Instalación y Configuración

python -m venv env
source env/Scripts/activate   # Windows

##  Instalar Dependencias

pip install -r requirements.txt

##  Configurar variables de entorno (.env)

SECRET_KEY=tu_clave
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=tu_password
DB_HOST=localhost
DB_PORT=5432

##  Aplicar migraciones

python manage.py migrate

##  Crear súper usuario

python manage.py createsuperuser

##  Ejecutar servidor

python manage.py runserver

## Frontend

npm install react react-dom
npm install typescript
npm install vite
npm install axios
npm install react-router-dom
npm install -D @types/react @types/react-dom @types/react-router-dom

npm install tailwindcss postcss autoprefixer
npx tailwindcss init -p

## Correr el server

npm run dev




