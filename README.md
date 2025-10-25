# 🚀 Reto Node.js - Módulos Mejorado

Este proyecto es una implementación mejorada y optimizada de un reto educativo de Node.js que demuestra el uso de módulos nativos, creación de servidores HTTP y manejo de eventos.

## 📋 Características

- ✅ **Información del Sistema**: Muestra detalles de la arquitectura, CPU, memoria y directorio actual
- ✅ **Servidor HTTP Avanzado**: Con múltiples rutas y interfaz web moderna
- ✅ **Sistema de Eventos**: EventEmitter personalizado con contador y logging
- ✅ **API REST**: Endpoints JSON para obtener datos del sistema
- ✅ **Interfaz Web**: HTML con CSS moderno y gradientes
- ✅ **Logging con Colores**: Terminal con output colorizado
- ✅ **Manejo de Errores**: Try-catch y manejo graceful de cierre
- ✅ **Headers de Seguridad**: Protecciones básicas HTTP
- ✅ **Estadísticas Periódicas**: Eventos automáticos cada 30 segundos

## 🚀 Instalación y Uso

### Prerequisitos
- Node.js 14.0.0 o superior

### Ejecutar el proyecto

```bash
# Ejecutar directamente
node reto-modulos-mejorado.js

# O usando npm
npm start

# Para desarrollo con auto-reload (requiere nodemon)
npm install
npm run dev
```

## 🌐 Rutas Disponibles

Una vez ejecutado, el servidor estará disponible en `http://127.0.0.1:3000/`

- **`GET /`** - Página principal con interfaz web moderna
- **`GET /info`** - Información del sistema en formato JSON
- **`GET /evento`** - Emite un evento personalizado manualmente
- **`GET /api/datos`** - API REST con datos completos del sistema

## 📊 Funcionalidades Implementadas

### 1. Información del Sistema
```javascript
// Muestra información detallada del sistema
console.log('📁 Directorio actual:', __dirname);
console.log('🏗️ Arquitectura:', os.arch());
console.log('💻 Plataforma:', os.platform());
console.log('🧠 CPU:', os.cpus()[0].model);
```

### 2. Sistema de Eventos Personalizado
```javascript
class MiEventEmitter extends EventEmitter {
    // Contador automático de eventos
    // Timestamps automáticos
    // Datos estructurados
}
```

### 3. Servidor HTTP con Routing
- Página principal con HTML moderno
- API endpoints JSON
- Manejo de errores 404 y 500
- Headers de seguridad
- Logging de peticiones

### 4. Características Avanzadas
- **Estadísticas periódicas**: Eventos cada 30 segundos
- **Cierre graceful**: Manejo de SIGTERM y SIGINT
- **Colores en terminal**: Output visual mejorado
- **Información completa**: CPU, memoria, interfaces de red

## 🔧 Mejoras Implementadas

### Respecto al código original:

| Aspecto | Original | Mejorado |
|---------|----------|----------|
| **Estructura** | Código comentado, desordenado | Código organizado, secciones claras |
| **Imports** | Al final del archivo | Al inicio, buenas prácticas |
| **Servidor** | Solo texto plano | HTML moderno + API REST |
| **Eventos** | Básico, sin datos | Sistema avanzado con contador |
| **Logging** | Básico | Colorizado y estructurado |
| **Errores** | Sin manejo | Try-catch completo |
| **Rutas** | Una sola | Múltiples endpoints |
| **Seguridad** | Ninguna | Headers básicos |
| **Monitoreo** | Ninguno | Estadísticas periódicas |

## 📈 Conceptos de Programación Explicados

### Módulos de Node.js
- **`os`**: Información del sistema operativo
- **`http`**: Creación de servidores web
- **`events`**: Sistema de eventos asíncrono
- **`path`**: Manipulación de rutas de archivos

### Patrones Implementados
- **Event-Driven**: Arquitectura basada en eventos
- **RESTful**: API siguiendo principios REST
- **Error Handling**: Manejo robusto de errores
- **Graceful Shutdown**: Cierre controlado del servidor

### Buenas Prácticas
- Imports al inicio del archivo
- Constantes para configuración
- Separación de responsabilidades
- Logging estructurado
- Manejo de errores consistente

## 🎯 Próximas Mejoras Sugeridas

- [ ] Implementar middleware personalizado
- [ ] Agregar sistema de logs a archivo
- [ ] Implementar WebSockets para eventos en tiempo real
- [ ] Agregar tests unitarios
- [ ] Implementar rate limiting
- [ ] Agregar monitoreo de performance
- [ ] Integrar con base de datos
- [ ] Implementar autenticación JWT

## 📝 Licencia

MIT - Proyecto educativo libre para uso y modificación.

---

**Creado con ❤️ para aprender Node.js**