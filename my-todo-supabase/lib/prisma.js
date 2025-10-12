// 🗄️ CONFIGURACIÓN DEL CLIENTE PRISMA
// Implementa el patrón Singleton para evitar múltiples conexiones
import { PrismaClient } from '@prisma/client'

// 🌐 PATRÓN SINGLETON GLOBAL
// Evita crear múltiples instancias de PrismaClient durante desarrollo
const globalForPrisma = globalThis                    // 📁 Referencia al objeto global

// 🔄 VERIFICACIÓN DE INSTANCIA EXISTENTE
// Solo crea nueva instancia si no existe una previa
if (!globalForPrisma.prisma) {
  globalForPrisma.prisma = new PrismaClient({
    // 📊 OPCIONAL: Configuraciones adicionales
    log: ['query', 'error', 'warn'],                // 📝 Logs de consultas y errores
  })
}

// 📤 EXPORTACIÓN DE LA INSTANCIA ÚNICA
// Garantiza que toda la aplicación use la misma conexión a BD
export const prisma = globalForPrisma.prisma

// 💡 BENEFICIOS:
// ✅ Evita el error "Too many clients" en desarrollo
// ✅ Mejora el rendimiento al reutilizar conexiones
// ✅ Previene memory leaks por múltiples instancias