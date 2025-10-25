// ========================================
// 🚀 RETO NODE.JS - MÓDULOS MEJORADO
// ========================================

// 📦 Importación de módulos (siempre al inicio)
const path = require('path');
const os = require('os');
const http = require('http');
const EventEmitter = require('events');
const fs = require('fs');

// 🎨 Colores para consola
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    blue: '\x1b[34m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    red: '\x1b[31m'
};

// 📍 1. INFORMACIÓN DEL SISTEMA
console.log(`${colors.bright}${colors.cyan}=== INFORMACIÓN DEL SISTEMA ===${colors.reset}`);
console.log(`${colors.green}📁 Directorio actual:${colors.reset} ${__dirname}`);
console.log(`${colors.green}📄 Archivo actual:${colors.reset} ${__filename}`);
console.log(`${colors.green}🏗️  Arquitectura:${colors.reset} ${os.arch()}`);
console.log(`${colors.green}💻 Plataforma:${colors.reset} ${os.platform()}`);
console.log(`${colors.green}🧠 CPU:${colors.reset} ${os.cpus()[0].model}`);
console.log(`${colors.green}💾 Memoria total:${colors.reset} ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
console.log(`${colors.green}⚡ Memoria libre:${colors.reset} ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
console.log();

// 🎪 2. SISTEMA DE EVENTOS PERSONALIZADO
class MiEventEmitter extends EventEmitter {
    constructor() {
        super();
        this.contadorEventos = 0;
    }

    emitirEventoPersonalizado(data = {}) {
        this.contadorEventos++;
        this.emit('eventoPersonalizado', {
            ...data,
            timestamp: new Date().toISOString(),
            contador: this.contadorEventos
        });
    }

    obtenerContador() {
        return this.contadorEventos;
    }
}

const miEmitter = new MiEventEmitter();

// Listener para evento personalizado
miEmitter.on('eventoPersonalizado', (data) => {
    console.log(`${colors.bright}${colors.yellow}🎉 ¡Evento personalizado emitido!${colors.reset}`);
    console.log(`${colors.blue}📊 Datos del evento:${colors.reset}`, data);
    console.log();
});

// Emitir evento inicial
miEmitter.emitirEventoPersonalizado({ 
    mensaje: 'Inicio de la aplicación',
    tipo: 'startup'
});

// 🌐 3. SERVIDOR HTTP MEJORADO
const PUERTO = process.env.PORT || 3000;

const servidor = http.createServer((req, res) => {
    try {
        // Headers de seguridad básicos
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('X-Frame-Options', 'DENY');
        res.setHeader('X-XSS-Protection', '1; mode=block');

        const url = req.url;
        const metodo = req.method;

        // Log de la petición
        console.log(`${colors.cyan}🌐 ${metodo} ${url}${colors.reset} - ${new Date().toLocaleString()}`);

        // Emitir evento por cada petición
        miEmitter.emitirEventoPersonalizado({
            tipo: 'peticion_http',
            url: url,
            metodo: metodo,
            userAgent: req.headers['user-agent']
        });

        // Routing básico
        switch (url) {
            case '/':
                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(`
                    <!DOCTYPE html>
                    <html lang="es">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>🚀 Reto Node.js - Módulos</title>
                        <style>
                            body { 
                                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                                color: white;
                                text-align: center;
                                padding: 2rem;
                                margin: 0;
                            }
                            .container {
                                max-width: 800px;
                                margin: 0 auto;
                                background: rgba(255,255,255,0.1);
                                padding: 2rem;
                                border-radius: 15px;
                                backdrop-filter: blur(10px);
                            }
                            h1 { font-size: 2.5rem; margin-bottom: 1rem; }
                            .info { margin: 1rem 0; padding: 1rem; background: rgba(255,255,255,0.1); border-radius: 10px; }
                            .nav { margin: 2rem 0; }
                            .nav a { 
                                display: inline-block; 
                                margin: 0 1rem; 
                                padding: 0.5rem 1rem; 
                                background: rgba(255,255,255,0.2); 
                                text-decoration: none; 
                                color: white; 
                                border-radius: 5px;
                                transition: all 0.3s;
                            }
                            .nav a:hover { background: rgba(255,255,255,0.3); transform: translateY(-2px); }
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <h1>🚀 ¡Hola, mundo desde Node.js!</h1>
                            <div class="info">
                                <h3>📊 Información del Sistema</h3>
                                <p><strong>🏗️ Arquitectura:</strong> ${os.arch()}</p>
                                <p><strong>💻 Plataforma:</strong> ${os.platform()}</p>
                                <p><strong>🧠 CPU:</strong> ${os.cpus()[0].model}</p>
                                <p><strong>📁 Directorio:</strong> ${__dirname}</p>
                                <p><strong>🎪 Eventos emitidos:</strong> ${miEmitter.obtenerContador()}</p>
                            </div>
                            <div class="nav">
                                <a href="/info">📊 Información</a>
                                <a href="/evento">🎉 Emitir Evento</a>
                                <a href="/api/datos">📡 API JSON</a>
                            </div>
                        </div>
                    </body>
                    </html>
                `);
                break;

            case '/info':
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({
                    sistema: {
                        arquitectura: os.arch(),
                        plataforma: os.platform(),
                        directorio: __dirname,
                        archivo: __filename,
                        cpu: os.cpus()[0].model,
                        memoriaTotal: `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
                        memoriaLibre: `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`
                    },
                    eventos: {
                        totalEmitidos: miEmitter.obtenerContador()
                    },
                    servidor: {
                        puerto: PUERTO,
                        uptime: process.uptime()
                    }
                }, null, 2));
                break;

            case '/evento':
                miEmitter.emitirEventoPersonalizado({
                    tipo: 'evento_manual',
                    mensaje: 'Evento emitido desde endpoint /evento'
                });
                res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end(`🎉 ¡Evento personalizado emitido! Total de eventos: ${miEmitter.obtenerContador()}`);
                break;

            case '/api/datos':
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({
                    mensaje: '¡Hola desde la API!',
                    timestamp: new Date().toISOString(),
                    datos: {
                        eventosEmitidos: miEmitter.obtenerContador(),
                        uptimeServidor: process.uptime(),
                        memoriaUsada: process.memoryUsage(),
                        version: process.version
                    }
                }, null, 2));
                break;

            default:
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(`
                    <h1>❌ 404 - Página no encontrada</h1>
                    <p>La ruta <strong>${url}</strong> no existe.</p>
                    <a href="/">🏠 Volver al inicio</a>
                `);
        }
    } catch (error) {
        console.error(`${colors.red}❌ Error en el servidor:${colors.reset}`, error);
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('❌ Error interno del servidor');
    }
});

// Manejo de errores del servidor
servidor.on('error', (error) => {
    console.error(`${colors.red}❌ Error del servidor:${colors.reset}`, error);
});

// Iniciar servidor
servidor.listen(PUERTO, () => {
    console.log(`${colors.bright}${colors.green}🚀 Servidor en ejecución en http://127.0.0.1:${PUERTO}/${colors.reset}`);
    console.log(`${colors.yellow}📱 Rutas disponibles:${colors.reset}`);
    console.log(`   ${colors.cyan}• GET /${colors.reset} - Página principal`);
    console.log(`   ${colors.cyan}• GET /info${colors.reset} - Información del sistema (JSON)`);
    console.log(`   ${colors.cyan}• GET /evento${colors.reset} - Emitir evento personalizado`);
    console.log(`   ${colors.cyan}• GET /api/datos${colors.reset} - API con datos del sistema`);
    console.log();
    
    // Emitir evento de servidor iniciado
    miEmitter.emitirEventoPersonalizado({
        tipo: 'servidor_iniciado',
        puerto: PUERTO,
        mensaje: 'Servidor HTTP iniciado correctamente'
    });
});

// 🎯 4. FUNCIONALIDADES ADICIONALES

// Función para generar estadísticas del sistema
function obtenerEstadisticasCompletas() {
    return {
        sistema: {
            plataforma: os.platform(),
            arquitectura: os.arch(),
            version: os.release(),
            hostname: os.hostname(),
            uptime: os.uptime()
        },
        memoria: {
            total: os.totalmem(),
            libre: os.freemem(),
            usado: os.totalmem() - os.freemem()
        },
        cpu: os.cpus(),
        interfaces: os.networkInterfaces(),
        directorio: __dirname,
        archivo: __filename,
        proceso: {
            version: process.version,
            uptime: process.uptime(),
            memoria: process.memoryUsage()
        }
    };
}

// Emitir evento con estadísticas cada 30 segundos
setInterval(() => {
    miEmitter.emitirEventoPersonalizado({
        tipo: 'estadisticas_periodicas',
        estadisticas: obtenerEstadisticasCompletas()
    });
}, 30000);

// Manejo de cierre graceful
process.on('SIGTERM', () => {
    console.log(`${colors.yellow}🔄 Recibida señal SIGTERM, cerrando servidor...${colors.reset}`);
    miEmitter.emitirEventoPersonalizado({
        tipo: 'servidor_cerrando',
        mensaje: 'Servidor cerrando por SIGTERM'
    });
    servidor.close(() => {
        console.log(`${colors.green}✅ Servidor cerrado correctamente${colors.reset}`);
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log(`${colors.yellow}\n🔄 Recibida señal SIGINT (Ctrl+C), cerrando servidor...${colors.reset}`);
    miEmitter.emitirEventoPersonalizado({
        tipo: 'servidor_cerrando',
        mensaje: 'Servidor cerrando por SIGINT'
    });
    servidor.close(() => {
        console.log(`${colors.green}✅ Servidor cerrado correctamente${colors.reset}`);
        process.exit(0);
    });
});