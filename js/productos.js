// Archivo que simula la respuesta de un backend con datos de productos
// Este archivo se puede reemplazar posteriormente por llamadas a una API real

const productos = [
    {
        id: 1,
        nombre: "Bambulab A1 Mini",
        precio: 679000,
        imagen: "img/productos/producto1.png",
        categoria: "impresoras-3d",
        destacado: true,
        especificaciones: `Especificaciones técnicas principales:
• Tecnología: FDM (Modelado por Deposición Fundida)
• Volumen de impresión: 180 × 180 × 180 mm
• Velocidad máxima: 500 mm/s
• Aceleración máxima: 10000 mm/s²
• Resolución de capa: Hasta 50 μm (0.05 mm)
• Hotend: Todo metal
• Temperatura máxima del hotend: 300°C
• Diámetro de la boquilla: 0.4 mm (estándar)
• Temperatura máxima de la cama: 80°C
• Filamentos compatibles: PLA, PETG, TPU, PVA (recomendados)
• Calibración: Automática completa
• Conectividad: Wi-Fi, tarjeta microSD, USB-C
• Software: Bambu Studio, Bambu Handy, OrcaSlicer
• Cámara de monitoreo: Sí, 1080p
• Sensores: Fin de filamento, enredo de filamento
• Recuperación por corte de energía: Sí`,
        descripcion: "Impresora 3D compacta ideal para principiantes y usuarios que buscan alta calidad de impresión con configuración mínima."
    },
    {
        id: 2,
        nombre: "Impresora 3D Resina Elegoo Mars 4",
        precio: 450000,
        imagen: "img/productos/producto2.jpg",
        categoria: "impresoras-resina",
        destacado: true,
        especificaciones: `Especificaciones técnicas:
• Tecnología: LCD MSLA
• Volumen de impresión: 130 × 80 × 160 mm
• Resolución de pantalla: 4K (3840 × 2400)
• Tamaño de píxel: 19 × 19 μm
• Grosor de capa: 0.01 - 0.2 mm
• Fuente de luz: Matriz LED UV
• Conectividad: USB, Wi-Fi (opcional)
• Sistema operativo: Compatible con Windows, Mac, Linux
• Software: Chitubox, Lychee Slicer
• Nivelación: Automática
• Filtro de carbono: Integrado`,
        descripcion: "Impresora de resina 4K que ofrece impresiones de alta precisión con increíble detalle y suavidad superficial."
    },
    {
        id: 3,
        nombre: "Filamento PLA Premium 1.75mm",
        precio: 25000,
        imagen: "img/productos/producto3.jpg",
        categoria: "filamentos",
        destacado: false,
        especificaciones: `Características del filamento:
• Material: PLA (Ácido Poliláctico)
• Diámetro: 1.75 mm ± 0.02 mm
• Peso: 1 kg
• Temperatura de impresión: 190-220°C
• Temperatura de cama: 0-60°C
• Tolerancia dimensional: ±0.03 mm
• Diámetro del carrete: 200 mm
• Ancho del carrete: 60 mm
• Colores disponibles: 15 colores diferentes
• Embalaje: Al vacío con desecante
• Origen: Fabricación alemana`,
        descripcion: "Filamento PLA de alta calidad con excelente consistencia dimensional y amplia gama de colores vibrantes."
    },
    {
        id: 4,
        nombre: "Kit Completo Herramientas 3D",
        precio: 85000,
        imagen: "img/productos/producto4.jpg",
        categoria: "accesorios",
        destacado: false,
        especificaciones: `Kit de 24 piezas Creality para mantenimiento y calibración:
• Espátula para retirar impresiones
• Cortador de filamento y alicates
• Pinzas de punta y multiusos
• Cúter con 5 filos intercambiables
• Llaves Allen y multifunción
• Nivelador de cama y llaves para nozzles
• Agujas de limpieza (10 unidades)
• Destornilladores Phillips y planos`,
    descripcion: "Kit profesional completo con todas las herramientas esenciales para mantenimiento, calibración y post-procesado de impresoras 3D. Ideal para aficionados y profesionales."
    },
    {
        id: 5,
        nombre: "Cama Magnética PEI Texturizada Panda 257x257mm",
        precio: 45000,
        imagen: "img/productos/producto5.jpg",
        categoria: "accesorios",
        destacado: true,
        especificaciones: `Especificaciones:
• Tamaño: 257×257 mm
• Material: Acero con recubrimiento PEI
• Tipo: Doble cara (texturizada + lisa)
• Temperatura máxima: 120°C
• Compatibilidad: Bambu Lab X1, P1, A1
• Adherencia: Excelente sin adhesivos
• Liberación: Fácil al enfriar
• Instalación: Magnética`,
        descripcion: "Cama magnética de acero con doble cara PEI: texturizada para mejor adherencia y lisa para acabados brillantes. Compatible con Bambu Lab X1, P1, A1. Fácil instalación y mantenimiento."
    },
    {
        id: 6,
        nombre: "Resina Creality Alta Precisión 1000gr",
        precio: 45000,
        imagen: "img/productos/producto6.jpg",
        categoria: "resinas",
        destacado: false,
        especificaciones: `Especificaciones técnicas:
• Peso: 1000 gr
• Longitud de onda: 405nm
• Viscosidad: 150-250 mPa·s
• Encogimiento: 3.62-4.24%
• Dureza: 85-88 Shore D
• Características: Bajo olor, alta precisión
• Tiempo de curado: Corto
• Compatibilidad: Amplia`,
        descripcion: "Resina UV de alta precisión con bajo olor y excelente fluidez. Ideal para impresiones detalladas con terminación suave y mínimo encogimiento."
    },
    {
    id: 7,
    nombre: "Impresora 3D Anycubic Kobra S1 Combo FDM",
    precio: 1395000,
    imagen: "img/productos/producto7.jpg",
    categoria: "impresoras-fdm",
    destacado: false,
    especificaciones: `Especificaciones técnicas:
• Tecnología: FDM (Extrusión directa)
• Volumen construcción: 250×250×250 mm
• Velocidad: Hasta 180 mm/s
• Nivelación: Sistema automático
• Hotend: 320°C, desmontaje sin herramientas
• Pantalla: Táctil 4.3 pulgadas
• Filamentos: PLA, ABS, TPU, PETG (1.75 mm)
• Estructura: Metálica estabilizada
• Funciones: Recuperación de energía
• Voltaje: 220V`,
    descripcion: "Impresora 3D FDM con extrusión directa y sistema de auto-nivelación. Volumen de 250x250x250 mm, hotend de 320°C y pantalla táctil. Ideal para filamentos flexibles y múltiples materiales."
    },
    {
    id: 8,
    nombre: "Bambu Lab AMS Lite Sistema Automático Materiales A1 / A1-Mini",
    precio: 670000,
    imagen: "img/productos/producto8.jpg",
    categoria: "accesorios",
    destacado: true,
    especificaciones: `Especificaciones técnicas:
• Compatibilidad: Exclusivo para series A1 y A1 mini
• Capacidad: 4 filamentos simultáneos
• Función: Impresión multicolor y multi-material
• Respaldo: Cambio automático entre carretes
• Filamentos: PLA, PETG, ABS, ASA, PA, PC (1.75 mm)
• No compatible: TPU flexible, materiales abrasivos
• RFID: Identificación automática filamentos Bambu Lab
• Carretes: Diámetro interior 53-58 mm, ancho 40-68 mm
• Ambiente: 10°C - 30°C, humedad <85%`,
    descripcion: "Sistema automático de materiales para impresión multicolor hasta con 4 filamentos. Exclusivo para impresoras Bambu Lab A1 y A1 Mini. Incluye función de respaldo automático y identificación RFID."
    },
    {
    id: 9,
    nombre: "Impresora 3D Creality Ender-3 V2 Neo",
    precio: 415000,
    imagen: "img/productos/producto9.jpg",
    categoria: "impresoras-fdm",
    destacado: true,
    especificaciones: `Especificaciones técnicas:
• Tecnología: FDM (Sistema Bowden)
• Volumen construcción: 220×220×250 mm
• Nivelación: CR Touch automática (16 puntos)
• Extrusor: Bowden totalmente metálico
• Boquilla: 0.4 mm (temperatura max: 260°C)
• Cama: Magnética PC (temperatura max: 100°C)
• Pantalla: 4.3 pulgadas a color
• Filamentos: PLA, PETG, ABS, TPU (1.75 mm)
• Conectividad: Tarjeta Micro SD, USB
• Funciones: Reanudación tras corte de luz`,
    descripcion: "Impresora 3D FDM con nivelación automática CR Touch y cama magnética PC. Montaje rápido en 3 pasos, ideal para principiantes. Incluye extrusor metálico y pantalla de 4.3 pulgadas."
    },
    {
    id: 10,
    nombre: "Máquina de Lavado y Curado Creality UW-03",
    precio: 285000,
    imagen: "img/productos/producto10.jpg",
    categoria: "impresoras-resina",
    destacado: true,
    especificaciones: `Especificaciones técnicas:
• Volumen lavado: 6.72 L (210×160×200 mm)
• Volumen curado: 10.64 L (215×165×300 mm)
• UV LED: 18 lámparas de 405 nm
• Velocidad lavado: 500 r/min (hélice magnética)
• Voltaje: 220V
• Modos: Velocidad rápida/normal
• Seguridad: Bloqueo UV, parada automática
• Dimensiones: 32.5×30.3×50.7 cm`,
    descripcion: "Estación automática de lavado y curado con tecnología DLP. Plataforma giratoria para curado uniforme, hélice magnética de alta potencia y triple sistema de seguridad. Ideal para piezas de resina de diversos tamaños."
    },
    {
    id: 11,
    nombre: "Creality Hyper PETG Transparent - 1,75 mm / 1000 g",
    precio: 42000,
    imagen: "img/productos/producto11.jpg",
    categoria: "filamentos",
    destacado: false,
    especificaciones: `Especificaciones técnicas:
• Material: PETG
• Diámetro: 1,75 mm (±0,05 mm)
• Temperatura extrusor: 190-260°C
• Temperatura cama: 45°C
• Velocidad impresión: 50-300 mm/s
• Peso: 1 kg
• Aplicaciones: Piezas estructurales, modelos al aire libre
• Características: Alta resistencia al impacto, transparente`,
    descripcion: "Filamento PETG de alta velocidad con excelente transparencia y resistencia al impacto. Ideal para piezas estructurales, modelos creativos y aplicaciones técnicas."
    },
    {
        id: 12,
        nombre: "Resina ABS 3.0 Anycubic",
        precio: 37000,
        imagen: "img/productos/producto12.jpg",
        categoria: "resinas",
        destacado: true,
        especificaciones: `Especificaciones técnicas:
• Volumen: 1000 ml
• Longitud de onda: 365-405nm
• Viscosidad: 280-300 mPa·s
• Dureza: 83-86 Shore D
• Elongación: 25-30%
• Resistencia a la tracción: 38-45 MPa
• Contracción: 3.9-4.9%
• Exposición normal: 2-3.6 segundos
• Características: Alta resistencia al impacto
• Compatibilidad: Impresoras LCD y DLP`,
        descripcion: "Resina ABS-Like altamente resistente a grietas y impactos, con excelente detalle y bajo olor. Ideal para piezas mecánicas, componentes electrónicos y aplicaciones funcionales."
    }
];