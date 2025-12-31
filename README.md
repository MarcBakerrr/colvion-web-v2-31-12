# COLVION - Landing Page

## 📁 Estructura Simple

```
colvion-final/
├── app/
│   ├── globals.css     ← Estilos (no tocar)
│   ├── layout.tsx      ← SEO (no tocar)  
│   └── page.tsx        ← Componentes (no tocar)
├── data/
│   └── content.ts      ← ⭐ EDITA AQUÍ TODO EL TEXTO
├── public/
│   ├── favicon.ico     ← Icono pestaña
│   ├── logo.png        ← Logo header
│   ├── og-image.jpg    ← Imagen al compartir
│   └── ...
└── package.json
```

---

## ✏️ CÓMO EDITAR TEXTOS

**Solo necesitas editar UN archivo: `data/content.ts`**

1. Abre el archivo `data/content.ts`
2. Busca el texto que quieres cambiar
3. Cámbialo (está entre comillas `"texto"`)
4. Guarda el archivo
5. ¡Listo! El cambio se ve automáticamente

### Ejemplo:

```typescript
// Antes
titulo: "Tienes un robot de 100.000€",

// Después  
titulo: "Tienes un camión de 200.000€",
```

---

## ⚠️ ANTES DE PUBLICAR

Abre `data/content.ts` y cambia estos datos por los tuyos:

```typescript
export const CONFIG = {
  whatsapp: "34612345678",        // ← Tu WhatsApp
  email: "tu@email.com",          // ← Tu email
  telefono: "+34 612 345 678",    // ← Tu teléfono
};
```

---

## 🚀 SUBIR A GITHUB + VERCEL

### Opción Fácil (sin terminal):

1. Ve a [github.com](https://github.com) → **New repository**
2. Nombre: `colvion-web` → **Create**
3. Click **"uploading an existing file"**
4. Arrastra TODOS los archivos de la carpeta
5. Click **"Commit changes"**

6. Ve a [vercel.com](https://vercel.com) → **Login con GitHub**
7. Click **"Add New Project"**
8. Selecciona `colvion-web`
9. Click **"Deploy"**

**¡Tu web estará online en 2 minutos!**

---

## 🎨 Colores de la marca

- Azul (marca): `#2563EB`
- Naranja (botones): `#EA580C`  
- Negro (títulos): `#0F172A`
- Gris (texto): `#475569`

---

## 📱 La web incluye:

- ✅ Diseño responsive (móvil + desktop)
- ✅ Botón sticky en móvil
- ✅ SEO optimizado
- ✅ Logo integrado
- ✅ Imagen para compartir (WhatsApp, LinkedIn)
- ✅ FAQ con acordeones
- ✅ Garantía destacada
