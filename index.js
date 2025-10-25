#!/usr/bin/env node

// ========================================
// 🚀 RETO NODE.JS - SCRIPT PRINCIPAL
// ========================================

const fs = require('fs');
const path = require('path');

// Colores para la terminal
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    blue: '\x1b[34m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    red: '\x1b[31m',
    magenta: '\x1b[35m'
};

function mostrarBanner() {
    console.log(`${colors.bright}${colors.cyan}`);
    console.log('╔══════════════════════════════════════════════════════════╗');
    console.log('║                                                          ║');
    console.log('║         🚀 RETO NODE.JS - MÓDULOS MEJORADO 🚀           ║');
    console.log('║                                                          ║');
    console.log('║    Proyecto educativo avanzado de Node.js con:          ║');
    console.log('║    • Módulos nativos (os, http, events, fs, path)       ║');
    console.log('║    • Servidor HTTP con múltiples rutas                  ║');
    console.log('║    • Sistema de eventos personalizado                   ║');
    console.log('║    • Utilidades avanzadas y monitoreo                   ║');
    console.log('║    • Interfaz web moderna                               ║');
    console.log('║                                                          ║');
    console.log('╚══════════════════════════════════════════════════════════╝');
    console.log(`${colors.reset}\n`);
}

function mostrarMenu() {
    console.log(`${colors.bright}${colors.yellow}📋 OPCIONES DISPONIBLES:${colors.reset}\n`);
    
    console.log(`${colors.green}1.${colors.reset} ${colors.bright}Ejecutar servidor principal${colors.reset}`);
    console.log(`   ${colors.cyan}→${colors.reset} Inicia el servidor HTTP con todas las funcionalidades`);
    console.log(`   ${colors.cyan}→${colors.reset} Disponible en: http://127.0.0.1:3000/\n`);
    
    console.log(`${colors.green}2.${colors.reset} ${colors.bright}Demo rápida de utilidades${colors.reset}`);
    console.log(`   ${colors.cyan}→${colors.reset} Muestra análisis del sistema y logging`);
    console.log(`   ${colors.cyan}→${colors.reset} Perfecto para ver las capacidades básicas\n`);
    
    console.log(`${colors.green}3.${colors.reset} ${colors.bright}Demo completa con monitoreo${colors.reset}`);
    console.log(`   ${colors.cyan}→${colors.reset} Incluye monitor de rendimiento y exportación de datos`);
    console.log(`   ${colors.cyan}→${colors.reset} Demo de 10 segundos con métricas en tiempo real\n`);
    
    console.log(`${colors.green}4.${colors.reset} ${colors.bright}Ver información del proyecto${colors.reset}`);
    console.log(`   ${colors.cyan}→${colors.reset} Muestra estructura de archivos y documentación\n`);
    
    console.log(`${colors.green}5.${colors.reset} ${colors.bright}Ejecutar código original${colors.reset}`);
    console.log(`   ${colors.cyan}→${colors.reset} Comparar con la versión original del reto\n`);
    
    console.log(`${colors.red}0.${colors.reset} ${colors.bright}Salir${colors.reset}\n`);
}

function mostrarInformacionProyecto() {
    console.log(`${colors.bright}${colors.magenta}📂 ESTRUCTURA DEL PROYECTO:${colors.reset}\n`);
    
    const archivos = [
        { nombre: 'reto-modulos-mejorado.js', desc: 'Servidor principal con todas las mejoras' },
        { nombre: 'utils.js', desc: 'Utilidades avanzadas (logging, monitoreo, análisis)' },
        { nombre: 'demo.js', desc: 'Demostraciones de funcionalidades' },
        { nombre: 'package.json', desc: 'Configuración del proyecto Node.js' },
        { nombre: 'config.json', desc: 'Archivo de configuración' },
        { nombre: 'README.md', desc: 'Documentación completa del proyecto' },
        { nombre: 'reto-modulos', desc: 'Código original del reto (sin mejoras)' }
    ];
    
    archivos.forEach(archivo => {
        const existe = fs.existsSync(path.join(__dirname, archivo.nombre));
        const icono = existe ? '✅' : '❌';
        console.log(`${icono} ${colors.cyan}${archivo.nombre}${colors.reset} - ${archivo.desc}`);
    });
    
    console.log(`\n${colors.bright}${colors.blue}🚀 MEJORAS IMPLEMENTADAS:${colors.reset}\n`);
    
    const mejoras = [
        'Estructura de código organizada y modular',
        'Servidor HTTP con múltiples rutas y API REST',
        'Sistema de eventos avanzado con contador',
        'Interfaz web moderna con CSS y gradientes',
        'Logging colorizado y estructurado',
        'Monitor de rendimiento en tiempo real',
        'Manejo robusto de errores y cierre graceful',
        'Headers de seguridad HTTP',
        'Utilidades para análisis del sistema',
        'Configuración centralizada',
        'Documentación completa',
        'Scripts de demostración'
    ];
    
    mejoras.forEach((mejora, index) => {
        console.log(`${colors.green}${index + 1}.${colors.reset} ${mejora}`);
    });
    
    console.log(`\n${colors.bright}${colors.yellow}💡 CONCEPTOS DEMOSTRADOS:${colors.reset}\n`);
    
    const conceptos = [
        'Módulos nativos de Node.js (os, http, events, fs, path)',
        'Arquitectura basada en eventos (Event-Driven)',
        'Creación de servidores HTTP',
        'Manejo de rutas y middleware',
        'Programación orientada a objetos',
        'Manejo de errores y excepciones',
        'Monitoreo y logging de aplicaciones',
        'Buenas prácticas de Node.js'
    ];
    
    conceptos.forEach(concepto => {
        console.log(`${colors.cyan}•${colors.reset} ${concepto}`);
    });
}

async function ejecutarOpcion(opcion) {
    const { spawn } = require('child_process');
    
    switch (opcion) {
        case '1':
            console.log(`${colors.green}🚀 Iniciando servidor principal...${colors.reset}\n`);
            spawn('node', ['reto-modulos-mejorado.js'], { stdio: 'inherit' });
            break;
            
        case '2':
            console.log(`${colors.blue}🧪 Ejecutando demo rápida...${colors.reset}\n`);
            spawn('node', ['demo.js', '--rapida'], { stdio: 'inherit' });
            break;
            
        case '3':
            console.log(`${colors.magenta}📊 Ejecutando demo completa...${colors.reset}\n`);
            spawn('node', ['demo.js', '--completa'], { stdio: 'inherit' });
            break;
            
        case '4':
            mostrarInformacionProyecto();
            await esperarTecla();
            break;
            
        case '5':
            console.log(`${colors.yellow}📜 Ejecutando código original...${colors.reset}\n`);
            console.log(`${colors.red}Nota: El código original tiene problemas de sintaxis.${colors.reset}`);
            console.log(`${colors.cyan}Mostrando contenido del archivo original:${colors.reset}\n`);
            try {
                const contenido = fs.readFileSync('reto-modulos', 'utf8');
                console.log(contenido);
            } catch (error) {
                console.log(`${colors.red}Error leyendo archivo original: ${error.message}${colors.reset}`);
            }
            await esperarTecla();
            break;
            
        case '0':
            console.log(`${colors.bright}${colors.green}👋 ¡Gracias por usar el proyecto! ¡Sigue aprendiendo Node.js!${colors.reset}\n`);
            process.exit(0);
            break;
            
        default:
            console.log(`${colors.red}❌ Opción inválida. Por favor selecciona una opción del 0 al 5.${colors.reset}\n`);
    }
}

function esperarTecla() {
    return new Promise((resolve) => {
        console.log(`\n${colors.dim}Presiona Enter para continuar...${colors.reset}`);
        process.stdin.once('data', () => resolve());
    });
}

async function main() {
    console.clear();
    mostrarBanner();
    
    // Verificar que los archivos existen
    const archivosRequeridos = ['reto-modulos-mejorado.js', 'utils.js', 'demo.js'];
    const archivosFaltantes = archivosRequeridos.filter(archivo => !fs.existsSync(archivo));
    
    if (archivosFaltantes.length > 0) {
        console.log(`${colors.red}❌ Error: Faltan archivos requeridos:${colors.reset}`);
        archivosFaltantes.forEach(archivo => {
            console.log(`   • ${archivo}`);
        });
        console.log(`\n${colors.yellow}Asegúrate de ejecutar este script desde el directorio del proyecto.${colors.reset}\n`);
        process.exit(1);
    }
    
    while (true) {
        mostrarMenu();
        
        process.stdout.write(`${colors.bright}Selecciona una opción (0-5): ${colors.reset}`);
        
        // Leer entrada del usuario
        const opcion = await new Promise((resolve) => {
            process.stdin.once('data', (data) => {
                resolve(data.toString().trim());
            });
        });
        
        console.log(); // Línea en blanco
        
        await ejecutarOpcion(opcion);
        
        if (opcion !== '0' && !['1'].includes(opcion)) {
            await esperarTecla();
            console.clear();
            mostrarBanner();
        }
    }
}

// Manejar interrupciones
process.on('SIGINT', () => {
    console.log(`\n\n${colors.yellow}👋 ¡Hasta luego! Gracias por usar el proyecto.${colors.reset}`);
    process.exit(0);
});

// Configurar stdin
process.stdin.setRawMode(false);
process.stdin.resume();
process.stdin.setEncoding('utf8');

// Iniciar aplicación
if (require.main === module) {
    main().catch(error => {
        console.error(`${colors.red}❌ Error: ${error.message}${colors.reset}`);
        process.exit(1);
    });
}