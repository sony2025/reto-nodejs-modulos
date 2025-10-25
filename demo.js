// ========================================
// 🧪 DEMO DE FUNCIONALIDADES AVANZADAS
// ========================================

const { 
    ConsoleUtils, 
    SystemAnalyzer, 
    Logger, 
    PerformanceMonitor, 
    FileUtils 
} = require('./utils');

async function demostracionCompleta() {
    ConsoleUtils.header('🚀 DEMO DE FUNCIONALIDADES AVANZADAS');

    // 1. Demo de ConsoleUtils
    ConsoleUtils.info('Iniciando demostración de utilidades...');
    ConsoleUtils.success('✅ ConsoleUtils funcionando correctamente');
    ConsoleUtils.warn('⚠️  Esta es una advertencia de prueba');
    ConsoleUtils.error('❌ Este es un error de prueba (simulado)');

    // 2. Demo de SystemAnalyzer
    console.log('\n');
    const infoSistema = SystemAnalyzer.mostrarEstadisticasDetalladas();

    // 3. Demo de Logger
    ConsoleUtils.header('📝 DEMO DEL SISTEMA DE LOGGING');
    const logger = new Logger('./logs.json');
    
    logger.info('Aplicación iniciada', { version: '1.0.0', usuario: 'demo' });
    logger.debug('Debug de prueba', { datos: { a: 1, b: 2 } });
    logger.warn('Advertencia de prueba', { memoria: process.memoryUsage() });
    logger.error('Error simulado', { error: 'Esto es solo una prueba' });

    // 4. Demo de PerformanceMonitor
    ConsoleUtils.header('📊 DEMO DEL MONITOR DE RENDIMIENTO');
    const monitor = new PerformanceMonitor();
    monitor.iniciar(2000); // Capturar métricas cada 2 segundos

    // Simular trabajo durante 10 segundos
    ConsoleUtils.info('Simulando trabajo por 10 segundos...');
    await simularTrabajo(10000);

    const estadisticas = monitor.obtenerEstadisticas();
    if (estadisticas) {
        console.log('\n📈 Estadísticas de rendimiento:');
        console.log(`   • Total capturas: ${estadisticas.totalCapturas}`);
        console.log(`   • Promedio Heap: ${SystemAnalyzer.formatearTamaño(estadisticas.promedioMemoriaHeap)}`);
        console.log(`   • Promedio RSS: ${SystemAnalyzer.formatearTamaño(estadisticas.promedioMemoriaRSS)}`);
    }

    monitor.detener();

    // 5. Demo de FileUtils
    ConsoleUtils.header('📁 DEMO DE UTILIDADES DE ARCHIVOS');
    try {
        const archivos = await FileUtils.leerDirectorio('./');
        ConsoleUtils.info(`Encontrados ${archivos.length} elementos en el directorio actual:`);
        
        for (const archivo of archivos.slice(0, 5)) { // Mostrar solo los primeros 5
            const stats = await FileUtils.obtenerEstadisticasArchivo(archivo.ruta);
            if (stats) {
                console.log(`   📄 ${archivo.nombre} (${archivo.tipo})`);
                console.log(`      • Tamaño: ${SystemAnalyzer.formatearTamaño(stats.tamaño)}`);
                console.log(`      • Modificado: ${FileUtils.formatearFecha(stats.modificado)}`);
            }
        }
    } catch (error) {
        ConsoleUtils.error(`Error en demo de archivos: ${error.message}`);
    }

    // 6. Exportar logs y métricas
    ConsoleUtils.header('💾 EXPORTANDO DATOS');
    try {
        logger.exportarLogs('./logs-demo.json');
        monitor.exportarMetricas('./metricas-demo.json');
        ConsoleUtils.success('Datos exportados correctamente');
    } catch (error) {
        ConsoleUtils.error(`Error exportando: ${error.message}`);
    }

    // 7. Resumen final
    ConsoleUtils.header('📋 RESUMEN DE LA DEMOSTRACIÓN');
    console.log('✅ Funcionalidades demostradas:');
    console.log('   • Sistema de logging con colores');
    console.log('   • Análisis completo del sistema');
    console.log('   • Monitor de rendimiento en tiempo real');
    console.log('   • Utilidades de manejo de archivos');
    console.log('   • Exportación de datos y métricas');
    
    ConsoleUtils.success('🎉 Demostración completada exitosamente!');
}

// Función para simular trabajo y generar métricas
async function simularTrabajo(duracion) {
    const inicio = Date.now();
    let contador = 0;
    
    return new Promise((resolve) => {
        const intervalo = setInterval(() => {
            // Simular algún trabajo
            contador++;
            
            // Usar algo de memoria ocasionalmente
            if (contador % 10 === 0) {
                const array = new Array(1000).fill('simulando trabajo...');
                array.forEach((item, index) => {
                    // Proceso simple para usar CPU
                    Math.sqrt(index * contador);
                });
            }
            
            // Verificar si ya pasó el tiempo
            if (Date.now() - inicio >= duracion) {
                clearInterval(intervalo);
                resolve();
            }
        }, 100);
    });
}

// Función para demo rápida (solo mostrar capacidades)
function demoRapida() {
    ConsoleUtils.header('🚀 DEMO RÁPIDA - CAPACIDADES DEL SISTEMA');
    
    SystemAnalyzer.mostrarEstadisticasDetalladas();
    
    ConsoleUtils.header('📝 EJEMPLO DE LOGGING');
    const logger = new Logger();
    logger.info('Sistema iniciado');
    logger.warn('Esta es una advertencia');
    logger.error('Error simulado');
    
    ConsoleUtils.success('Demo rápida completada!');
}

// Ejecutar según argumentos de línea de comandos
if (require.main === module) {
    const args = process.argv.slice(2);
    
    if (args.includes('--rapida') || args.includes('-r')) {
        demoRapida();
    } else if (args.includes('--completa') || args.includes('-c')) {
        demostracionCompleta().catch(error => {
            ConsoleUtils.error(`Error en demostración: ${error.message}`);
            process.exit(1);
        });
    } else {
        console.log('🧪 Demo de Funcionalidades Avanzadas');
        console.log('');
        console.log('Uso:');
        console.log('  node demo.js --rapida     # Demo rápida (solo mostrar)');
        console.log('  node demo.js --completa   # Demo completa (con monitoreo)');
        console.log('');
        console.log('Ejecutando demo rápida por defecto...');
        console.log('');
        demoRapida();
    }
}