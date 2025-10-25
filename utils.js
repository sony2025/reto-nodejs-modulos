// ========================================
// 🔧 UTILIDADES ADICIONALES PARA EL PROYECTO
// ========================================

const os = require('os');
const fs = require('fs');
const path = require('path');

// 🎨 Utilidades de consola con colores
class ConsoleUtils {
    static colors = {
        reset: '\x1b[0m',
        bright: '\x1b[1m',
        dim: '\x1b[2m',
        underscore: '\x1b[4m',
        blink: '\x1b[5m',
        reverse: '\x1b[7m',
        hidden: '\x1b[8m',
        
        // Colores de texto
        black: '\x1b[30m',
        red: '\x1b[31m',
        green: '\x1b[32m',
        yellow: '\x1b[33m',
        blue: '\x1b[34m',
        magenta: '\x1b[35m',
        cyan: '\x1b[36m',
        white: '\x1b[37m',
        
        // Colores de fondo
        bgBlack: '\x1b[40m',
        bgRed: '\x1b[41m',
        bgGreen: '\x1b[42m',
        bgYellow: '\x1b[43m',
        bgBlue: '\x1b[44m',
        bgMagenta: '\x1b[45m',
        bgCyan: '\x1b[46m',
        bgWhite: '\x1b[47m'
    };

    static log(message, color = 'white') {
        console.log(`${this.colors[color]}${message}${this.colors.reset}`);
    }

    static success(message) {
        this.log(`✅ ${message}`, 'green');
    }

    static error(message) {
        this.log(`❌ ${message}`, 'red');
    }

    static warn(message) {
        this.log(`⚠️  ${message}`, 'yellow');
    }

    static info(message) {
        this.log(`ℹ️  ${message}`, 'cyan');
    }

    static header(message) {
        console.log('\n' + '='.repeat(50));
        this.log(message, 'bright');
        console.log('='.repeat(50) + '\n');
    }
}

// 📊 Clase para análisis del sistema
class SystemAnalyzer {
    static obtenerInformacionCompleta() {
        return {
            sistema: {
                plataforma: os.platform(),
                arquitectura: os.arch(),
                version: os.release(),
                hostname: os.hostname(),
                uptime: os.uptime(),
                loadavg: os.loadavg(),
                type: os.type()
            },
            memoria: {
                total: os.totalmem(),
                libre: os.freemem(),
                usado: os.totalmem() - os.freemem(),
                porcentajeUso: ((os.totalmem() - os.freemem()) / os.totalmem() * 100).toFixed(2)
            },
            cpu: {
                cores: os.cpus(),
                cantidad: os.cpus().length,
                modelo: os.cpus()[0].model,
                velocidad: os.cpus()[0].speed
            },
            directorios: {
                home: os.homedir(),
                tmp: os.tmpdir(),
                actual: process.cwd()
            },
            proceso: {
                pid: process.pid,
                version: process.version,
                platform: process.platform,
                arch: process.arch,
                uptime: process.uptime(),
                memoria: process.memoryUsage(),
                argv: process.argv,
                env: Object.keys(process.env).length
            },
            red: os.networkInterfaces()
        };
    }

    static formatearTamaño(bytes) {
        const unidades = ['B', 'KB', 'MB', 'GB', 'TB'];
        let i = 0;
        while (bytes >= 1024 && i < unidades.length - 1) {
            bytes /= 1024;
            i++;
        }
        return `${bytes.toFixed(2)} ${unidades[i]}`;
    }

    static mostrarEstadisticasDetalladas() {
        const info = this.obtenerInformacionCompleta();
        
        ConsoleUtils.header('📊 ANÁLISIS COMPLETO DEL SISTEMA');
        
        // Información del sistema
        ConsoleUtils.info('🖥️  SISTEMA OPERATIVO');
        console.log(`   • Plataforma: ${info.sistema.plataforma}`);
        console.log(`   • Arquitectura: ${info.sistema.arquitectura}`);
        console.log(`   • Versión: ${info.sistema.version}`);
        console.log(`   • Hostname: ${info.sistema.hostname}`);
        console.log(`   • Uptime: ${(info.sistema.uptime / 3600).toFixed(2)} horas`);
        
        // Información de memoria
        ConsoleUtils.info('\n💾 MEMORIA');
        console.log(`   • Total: ${this.formatearTamaño(info.memoria.total)}`);
        console.log(`   • Libre: ${this.formatearTamaño(info.memoria.libre)}`);
        console.log(`   • Usado: ${this.formatearTamaño(info.memoria.usado)}`);
        console.log(`   • Porcentaje de uso: ${info.memoria.porcentajeUso}%`);
        
        // Información de CPU
        ConsoleUtils.info('\n🧠 PROCESADOR');
        console.log(`   • Modelo: ${info.cpu.modelo}`);
        console.log(`   • Cores: ${info.cpu.cantidad}`);
        console.log(`   • Velocidad: ${info.cpu.velocidad} MHz`);
        
        // Información del proceso
        ConsoleUtils.info('\n⚡ PROCESO ACTUAL');
        console.log(`   • PID: ${info.proceso.pid}`);
        console.log(`   • Versión Node: ${info.proceso.version}`);
        console.log(`   • Uptime: ${info.proceso.uptime.toFixed(2)} segundos`);
        console.log(`   • Memoria RSS: ${this.formatearTamaño(info.proceso.memoria.rss)}`);
        console.log(`   • Heap usado: ${this.formatearTamaño(info.proceso.memoria.heapUsed)}`);
        console.log(`   • Variables de entorno: ${info.proceso.env}`);
        
        return info;
    }
}

// 📝 Generador de logs
class Logger {
    constructor(archivo = null) {
        this.archivo = archivo;
        this.logs = [];
    }

    log(nivel, mensaje, datos = null) {
        const entrada = {
            timestamp: new Date().toISOString(),
            nivel: nivel,
            mensaje: mensaje,
            datos: datos,
            pid: process.pid
        };

        this.logs.push(entrada);

        // Mostrar en consola
        const color = this.obtenerColorPorNivel(nivel);
        ConsoleUtils.log(`[${entrada.timestamp}] ${nivel.toUpperCase()}: ${mensaje}`, color);

        // Guardar en archivo si está configurado
        if (this.archivo) {
            this.escribirArchivo(entrada);
        }
    }

    obtenerColorPorNivel(nivel) {
        const colores = {
            'debug': 'cyan',
            'info': 'blue',
            'warn': 'yellow',
            'error': 'red',
            'fatal': 'magenta'
        };
        return colores[nivel] || 'white';
    }

    escribirArchivo(entrada) {
        const linea = JSON.stringify(entrada) + '\n';
        fs.appendFile(this.archivo, linea, (err) => {
            if (err) {
                console.error('Error escribiendo log:', err);
            }
        });
    }

    debug(mensaje, datos) { this.log('debug', mensaje, datos); }
    info(mensaje, datos) { this.log('info', mensaje, datos); }
    warn(mensaje, datos) { this.log('warn', mensaje, datos); }
    error(mensaje, datos) { this.log('error', mensaje, datos); }
    fatal(mensaje, datos) { this.log('fatal', mensaje, datos); }

    obtenerLogs() {
        return this.logs;
    }

    exportarLogs(archivo) {
        fs.writeFileSync(archivo, JSON.stringify(this.logs, null, 2));
        ConsoleUtils.success(`Logs exportados a: ${archivo}`);
    }
}

// 🔄 Monitor de rendimiento
class PerformanceMonitor {
    constructor() {
        this.metricas = [];
        this.intervalo = null;
    }

    iniciar(intervalos = 5000) {
        this.intervalo = setInterval(() => {
            this.capturarMetricas();
        }, intervalos);
        ConsoleUtils.success('Monitor de rendimiento iniciado');
    }

    detener() {
        if (this.intervalo) {
            clearInterval(this.intervalo);
            this.intervalo = null;
            ConsoleUtils.warn('Monitor de rendimiento detenido');
        }
    }

    capturarMetricas() {
        const metrica = {
            timestamp: new Date().toISOString(),
            memoria: process.memoryUsage(),
            cpu: process.cpuUsage(),
            uptime: process.uptime(),
            sistemaMemoria: {
                total: os.totalmem(),
                libre: os.freemem()
            },
            loadAvg: os.loadavg()
        };

        this.metricas.push(metrica);
        
        // Mantener solo las últimas 100 métricas
        if (this.metricas.length > 100) {
            this.metricas.shift();
        }
    }

    obtenerEstadisticas() {
        if (this.metricas.length === 0) return null;

        const ultima = this.metricas[this.metricas.length - 1];
        return {
            ultimaMetrica: ultima,
            totalCapturas: this.metricas.length,
            promedioMemoriaHeap: this.calcularPromedio('memoria.heapUsed'),
            promedioMemoriaRSS: this.calcularPromedio('memoria.rss')
        };
    }

    calcularPromedio(campo) {
        const valores = this.metricas.map(m => this.obtenerValorAnidado(m, campo));
        return valores.reduce((a, b) => a + b, 0) / valores.length;
    }

    obtenerValorAnidado(obj, campo) {
        return campo.split('.').reduce((o, i) => o[i], obj);
    }

    exportarMetricas(archivo) {
        fs.writeFileSync(archivo, JSON.stringify(this.metricas, null, 2));
        ConsoleUtils.success(`Métricas exportadas a: ${archivo}`);
    }
}

// 📁 Utilidades de archivos
class FileUtils {
    static async leerDirectorio(ruta) {
        try {
            const archivos = await fs.promises.readdir(ruta, { withFileTypes: true });
            return archivos.map(archivo => ({
                nombre: archivo.name,
                tipo: archivo.isDirectory() ? 'directorio' : 'archivo',
                ruta: path.join(ruta, archivo.name)
            }));
        } catch (error) {
            ConsoleUtils.error(`Error leyendo directorio ${ruta}: ${error.message}`);
            return [];
        }
    }

    static async obtenerEstadisticasArchivo(archivo) {
        try {
            const stats = await fs.promises.stat(archivo);
            return {
                tamaño: stats.size,
                creado: stats.birthtime,
                modificado: stats.mtime,
                accedido: stats.atime,
                esDirectorio: stats.isDirectory(),
                esArchivo: stats.isFile(),
                permisos: stats.mode
            };
        } catch (error) {
            ConsoleUtils.error(`Error obteniendo estadísticas de ${archivo}: ${error.message}`);
            return null;
        }
    }

    static formatearFecha(fecha) {
        return fecha.toLocaleString('es-ES', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
}

module.exports = {
    ConsoleUtils,
    SystemAnalyzer,
    Logger,
    PerformanceMonitor,
    FileUtils
};