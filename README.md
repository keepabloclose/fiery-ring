# 🔥 Plataforma LEGADO - Guía de Despliegue Local

Esta guía está diseñada para poner en marcha el proyecto rápidamente en un entorno local (Windows).

## 🚀 Instrucciones para Antigravity (Para el Cliente)

Si estás usando Antigravity (Cursor/VSCode con IA), simplemente copia y pega el siguiente bloque de instrucciones en el chat de la IA una vez hayas abierto la carpeta del proyecto:

```text
Por favor, configura y ejecuta este proyecto por mí. Sigue estos pasos:

1. Ejecuta el script de instalación automática: .\setup_local.bat
2. Una vez termine, inicia el servidor de desarrollo: npm run dev
3. Notifícame cuando esté listo y dame la URL local.
```

---

## 🛠️ Instalación Manual (Paso a Paso)

Si prefieres hacerlo manualmente desde la terminal:

### 1. Instalación y Configuración
Ejecuta el script automático que hemos preparado. Este instalará las librerías, configurará la base de datos y creará los usuarios.

```bash
.\setup_local.bat
```

### 2. Iniciar la Plataforma
Una vez termine el paso anterior, inicia el servidor:

```bash
npm run dev
```

Abre tu navegador y entra en: **http://localhost:3000**

---

## 🔑 Credenciales de Acceso

El sistema viene precargado con cuentas para probar los diferentes roles:

| Rol | Usuario | Contraseña | Nivel |
| :--- | :--- | :--- | :--- |
| **Comandante** | `test_comandante@legado.com` | `password123` | 🛡️ Alto Mando |
| **Recluta** | `test_novato@legado.com` | `password123` | 🎖️ Básico |
| **Administrador** | `admin@legado.com` | `admin` | 🔧 Panel Admin |

---

## 🌐 ¿Cómo compartir el proyecto? (Tunneling)
Si necesitas mostrar esto a alguien fuera de tu red local, puedes abrir un túnel temporal:

```bash
npx localtunnel --port 3000
```
*(Esto te dará una URL pública temporal)*

---
**Nota:** Este proyecto requiere Node.js instalado en el sistema.
