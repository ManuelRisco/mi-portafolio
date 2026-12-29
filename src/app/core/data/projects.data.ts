import { Project } from '../models/project.model';

export const PROJECTS: readonly Project[] = [
  {
    slug: 'eco-pizza',
    shortTitle: 'Eco Pizza',
    title: 'Eco Pizza — Plataforma Web E-commerce y Gestión Comercial',
    architectureType: 'Arquitectura Hexagonal (Backend)',
    summary:
      'Plataforma web para ventas online y operación comercial de un restaurante, desarrollada con Arquitectura Hexagonal en el backend (Spring Boot), Angular, SQL Server y herramientas de DevOps, testing y calidad.',
    overview:
      'Eco Pizza centraliza la tienda online y la administración operativa del restaurante en una sola plataforma. El backend fue diseñado bajo Arquitectura Hexagonal para aislar la lógica de negocio de los adaptadores web, la persistencia en SQL Server y los servicios externos.',
    problem:
      'Controlar recetas, costos de insumos, inventario, pedidos online y comprobantes electrónicos en herramientas separadas genera desajustes de stock y demoras operativas.',
    solution:
      'Se implementó un backend con Spring Boot siguiendo Arquitectura Hexagonal (puertos y adaptadores) conectado a Angular y SQL Server, contenerizado con Docker y Nginx, respaldado por pruebas en JUnit 5, Testcontainers, JaCoCo y análisis en SonarQube.',
    coverImage: '/images/projects/eco-pizza/portada.webp',
    coverIsPlaceholder: true,
    coverAlt: 'Vista principal de la plataforma Eco Pizza E-commerce y Gestión Comercial',
    technologies: [
      { name: 'Spring Boot', iconKey: 'spring-boot', role: 'Framework backend bajo Arquitectura Hexagonal' },
      { name: 'Angular', iconKey: 'angular', role: 'Framework frontend para tienda online y panel administrativo' },
      { name: 'SQL Server', iconKey: 'sql-server', role: 'Base de datos relacional para ventas, recetas e inventario' },
      { name: 'Docker', iconKey: 'docker', role: 'Contenerización de servicios para despliegue reproducible' },
      { name: 'Nginx', iconKey: 'nginx', role: 'Proxy inverso y entrega de la aplicación web' },
      { name: 'JUnit 5', iconKey: 'junit', role: 'Framework de pruebas unitarias y de integración' },
      { name: 'Testcontainers', iconKey: 'testcontainers', role: 'Pruebas de integración contra contenedores reales' },
      { name: 'JaCoCo', iconKey: 'jacoco', role: 'Medición de cobertura de pruebas automatizadas' },
      { name: 'SonarQube', iconKey: 'sonarqube', role: 'Inspección continua de calidad de código' },
    ],
    features: [
      {
        title: 'Autenticación JWT y Google OAuth2',
        description: 'Inicio de sesión con tokens JWT, acceso con Google y recuperación de contraseña por OTP.',
        icon: 'shield',
      },
      {
        title: 'Inventario, recetas y costos',
        description: 'Control de stock de insumos, cálculo de costos por receta y gestión de precios.',
        icon: 'layers',
      },
      {
        title: 'Comprobantes electrónicos',
        description: 'Emisión y anulación de boletas, facturas y notas de crédito vinculadas a cada venta.',
        icon: 'file-text',
      },
      {
        title: 'Caché y notificaciones',
        description: 'Optimización de lecturas frecuentes y envío automático de correos transaccionales.',
        icon: 'bell',
      },
      {
        title: 'Pruebas con Testcontainers y JUnit 5',
        description: 'Validación automatizada sobre base de datos real en contenedor junto con cobertura JaCoCo.',
        icon: 'code',
      },
      {
        title: 'Calidad y despliegue con Docker',
        description: 'Análisis estático en SonarQube y despliegue orquestado mediante Docker y Nginx.',
        icon: 'server',
      },
    ],
    architectureDiagram: {
      title: 'Arquitectura Hexagonal — Eco Pizza',
      subtitle: 'Separación entre aplicación web Angular, adaptadores de entrada, núcleo de dominio Spring Boot y adaptadores de salida.',
      viewBoxWidth: 960,
      viewBoxHeight: 420,
      nodes: [
        {
          id: 'client',
          label: 'Angular',
          sublabel: 'Tienda Web & Admin',
          kind: 'client',
          x: 115,
          y: 210,
          width: 165,
          height: 66,
        },
        {
          id: 'nginx',
          label: 'Nginx / Docker',
          sublabel: 'Proxy Inverso',
          kind: 'gateway',
          x: 335,
          y: 210,
          width: 165,
          height: 66,
        },
        {
          id: 'hex-core',
          label: 'Spring Boot',
          sublabel: 'Arquitectura Hexagonal',
          kind: 'service',
          x: 590,
          y: 210,
          width: 205,
          height: 76,
        },
        {
          id: 'oauth',
          label: 'Google OAuth2 & Correo',
          sublabel: 'Adaptadores Salida',
          kind: 'external',
          x: 840,
          y: 105,
          width: 185,
          height: 64,
        },
        {
          id: 'db',
          label: 'SQL Server',
          sublabel: 'Adaptador Persistencia',
          kind: 'database',
          x: 840,
          y: 315,
          width: 185,
          height: 68,
        },
      ],
      edges: [
        { from: 'client', to: 'nginx', label: 'HTTPS' },
        { from: 'nginx', to: 'hex-core', label: 'API REST / JWT' },
        { from: 'hex-core', to: 'oauth', label: 'Puertos Salida', bidirectional: true },
        { from: 'hex-core', to: 'db', label: 'Repositorio', bidirectional: true },
      ],
    },
    flowDiagram: {
      id: 'eco-sales-flow',
      title: 'Flujo principal de pedido y comprobante electrónico',
      subtitle: 'Recorrido desde el pedido online hasta el registro de stock y emisión fiscal.',
      steps: [
        {
          step: '01',
          title: 'Autenticación y carrito',
          actor: 'Angular',
          description: 'El cliente accede vía JWT o Google OAuth2 y confirma su pedido desde la tienda online.',
          badge: 'Cliente',
        },
        {
          step: '02',
          title: 'Casos de uso de negocio',
          actor: 'Dominio Hexagonal',
          description: 'El núcleo valida precios, costos de receta y disponibilidad de inventario mediante puertos.',
          badge: 'Dominio',
        },
        {
          step: '03',
          title: 'Persistencia transaccional',
          actor: 'SQL Server',
          description: 'Registra la venta y actualiza existencias de manera consistente.',
          badge: 'Datos',
        },
        {
          step: '04',
          title: 'Comprobante y notificación',
          actor: 'Adaptadores',
          description: 'Emite boleta o factura (o nota de crédito al anular) y envía el aviso por correo.',
          badge: 'Salida',
        },
      ],
    },
    videos: [
      {
        id: 'eco-video-1',
        title: 'Recorrido completo de Eco Pizza (Tienda online, gestión comercial y comprobantes)',
        description:
          'Espacio preparado para mostrar en video el catálogo, panel administrativo, control de inventario y emisión de comprobantes.',
        src: '/videos/projects/eco-pizza/demo-principal.mp4',
        alt: 'Video demostrativo de la plataforma Eco Pizza',
        durationLabel: 'Demo en video',
        isPlaceholder: true,
      },
    ],
    gallery: [
      {
        id: 'eco-1',
        title: 'Tienda online y catálogo de productos',
        caption: 'Vista principal orientada al cliente para realizar pedidos en línea.',
        moduleLabel: 'Angular · E-commerce',
        src: '/images/projects/eco-pizza/catalogo.webp',
        alt: 'Captura del catálogo online de Eco Pizza en Angular',
        isPlaceholder: true,
      },
      {
        id: 'eco-2',
        title: 'Gestión de inventario, recetas y costos',
        caption: 'Panel interno para administrar insumos, costos de receta y precios.',
        moduleLabel: 'Gestión Comercial',
        src: '/images/projects/eco-pizza/recetas-costos.webp',
        alt: 'Captura del módulo de inventario, recetas y costos de Eco Pizza',
        isPlaceholder: true,
      },
      {
        id: 'eco-3',
        title: 'Emisión y anulación de comprobantes',
        caption: 'Boletas, facturas y notas de crédito vinculadas al historial de ventas.',
        moduleLabel: 'Comprobantes',
        src: '/images/projects/eco-pizza/comprobantes.webp',
        alt: 'Captura del módulo de comprobantes electrónicos en Eco Pizza',
        isPlaceholder: true,
      },
      {
        id: 'eco-4',
        title: 'Calidad de código y cobertura',
        caption: 'Resultados de pruebas automatizadas con JUnit 5, Testcontainers, JaCoCo y SonarQube.',
        moduleLabel: 'QA · SonarQube',
        src: '/images/projects/eco-pizza/sonarqube.webp',
        alt: 'Captura del reporte de calidad en SonarQube y JaCoCo para Eco Pizza',
        isPlaceholder: true,
      },
    ],
    repoUrl: 'https://github.com/ManuelRisco/ECO_PIZZA',
  },
  {
    slug: 'notificaciones-stock',
    shortTitle: 'Notificaciones de Stock — Tecnofilm',
    title: 'Sistema de Notificaciones de Stock — Tecnofilm',
    architectureType: 'Aplicación Web + Proceso CLI (ERP)',
    summary:
      'Sistema desarrollado con Laravel, SQL Server y Git para monitorear niveles mínimos de inventario en el ERP corporativo, enviar alertas automáticas y visualizar reportes operativos.',
    overview:
      'Solución empresarial implementada para Tecnofilm S.A.C. que conecta un tablero web y un proceso CLI programable en Laravel directamente con la base de datos SQL Server del ERP corporativo para detectar quiebres o mínimos de stock.',
    problem:
      'La revisión manual de stock mínimo por almacén, categoría y grupos consolidados en el ERP retrasaba las alertas de reposición y generaba riesgo de notificaciones repetidas.',
    solution:
      'Se construyó una aplicación con Laravel integrada a SQL Server y versionada con Git. El comando CLI programado verifica mínimos de inventario con bloqueo de concurrencia y control de duplicados antes de enviar alertas por correo, mientras el tablero web permite consultar el estado y exportar reportes Excel.',
    coverImage: '/images/projects/notificaciones-stock/portada.webp',
    coverIsPlaceholder: true,
    coverAlt: 'Vista principal del Sistema de Notificaciones de Stock de Tecnofilm',
    technologies: [
      { name: 'Laravel', iconKey: 'laravel', role: 'Tablero web, lógica de alertas y comando CLI programable' },
      { name: 'SQL Server', iconKey: 'sql-server', role: 'Base de datos corporativa del ERP consultada en tiempo real' },
      { name: 'Git', iconKey: 'git', role: 'Control de versiones y trazabilidad de cambios' },
    ],
    features: [
      {
        title: 'Monitoreo multi-nivel de stock',
        description: 'Control por almacén, categoría y grupos consolidados sobre umbrales mínimos del ERP.',
        icon: 'layers',
      },
      {
        title: 'Integración directa con SQL Server',
        description: 'Consultas optimizadas al ERP corporativo respetando permisos y reglas vigentes.',
        icon: 'database',
      },
      {
        title: 'Proceso CLI sin duplicados',
        description: 'Bloqueo de concurrencia y banderas de ejecución para evitar correos repetidos.',
        icon: 'lock',
      },
      {
        title: 'Alertas y exportación Excel',
        description: 'Envío automático de notificaciones por correo y descarga de reportes desde el tablero.',
        icon: 'mail',
      },
    ],
    architectureDiagram: {
      title: 'Arquitectura general — Notificaciones de Stock',
      subtitle: 'Tablero web y proceso CLI en Laravel conectados a SQL Server del ERP corporativo.',
      viewBoxWidth: 960,
      viewBoxHeight: 400,
      nodes: [
        {
          id: 'scheduler',
          label: 'Programador Tareas',
          sublabel: 'Ejecución periódica',
          kind: 'external',
          x: 120,
          y: 115,
          width: 175,
          height: 62,
        },
        {
          id: 'cli',
          label: 'Laravel CLI',
          sublabel: 'Concurrencia & Banderas',
          kind: 'worker',
          x: 380,
          y: 115,
          width: 190,
          height: 66,
        },
        {
          id: 'user',
          label: 'Usuario ERP',
          sublabel: 'Navegador Web',
          kind: 'client',
          x: 120,
          y: 285,
          width: 175,
          height: 62,
        },
        {
          id: 'web',
          label: 'Tablero Web Laravel',
          sublabel: 'Permisos & Reportes Excel',
          kind: 'service',
          x: 380,
          y: 285,
          width: 190,
          height: 68,
        },
        {
          id: 'mail',
          label: 'Servidor Correo',
          sublabel: 'Alertas de stock bajo',
          kind: 'external',
          x: 740,
          y: 105,
          width: 180,
          height: 62,
        },
        {
          id: 'erp-db',
          label: 'SQL Server (ERP)',
          sublabel: 'Inventario y permisos',
          kind: 'database',
          x: 740,
          y: 270,
          width: 185,
          height: 70,
        },
      ],
      edges: [
        { from: 'scheduler', to: 'cli', label: 'Ejecuta' },
        { from: 'cli', to: 'mail', label: 'Notifica alertas' },
        { from: 'cli', to: 'erp-db', label: 'Consulta ERP', bidirectional: true },
        { from: 'user', to: 'web', label: 'HTTP / Sesión' },
        { from: 'web', to: 'erp-db', label: 'Lectura & Permisos', bidirectional: true },
      ],
    },
    flowDiagram: {
      id: 'stock-cli-flow',
      title: 'Flujo de monitoreo automático y control de duplicados',
      subtitle: 'Cómo actúa el proceso programado para detectar stock bajo sin saturar correos.',
      steps: [
        {
          step: '01',
          title: 'Bloqueo de ejecución única',
          actor: 'Proceso CLI',
          description: 'Verifica el bloqueo de concurrencia para garantizar que no corran dos instancias al mismo tiempo.',
          badge: 'Concurrencia',
        },
        {
          step: '02',
          title: 'Consulta al ERP',
          actor: 'SQL Server',
          description: 'Compara existencias actuales frente al stock mínimo por almacén, categoría y grupo consolidado.',
          badge: 'ERP',
        },
        {
          step: '03',
          title: 'Filtro de banderas',
          actor: 'Laravel',
          description: 'Descarta artículos ya notificados previamente y selecciona solo nuevas alertas.',
          badge: 'Sin duplicados',
        },
        {
          step: '04',
          title: 'Alerta y tablero',
          actor: 'Correo & Web',
          description: 'Envía el correo a los responsables y actualiza los datos visibles en el tablero con exportación Excel.',
          badge: 'Notificación',
        },
      ],
    },
    videos: [
      {
        id: 'stock-video-1',
        title: 'Demostración del tablero de monitoreo y alertas de stock',
        description:
          'Espacio preparado para mostrar en video el tablero de alertas, filtros por almacén/grupo y descarga de reportes.',
        src: '/videos/projects/notificaciones-stock/demo-principal.mp4',
        alt: 'Video demostrativo del Sistema de Notificaciones de Stock — Tecnofilm',
        durationLabel: 'Demo en video',
        isPlaceholder: true,
      },
    ],
    gallery: [
      {
        id: 'stock-1',
        title: 'Tablero de alertas de stock bajo',
        caption: 'Vista consolidada por almacén, categoría y grupo de artículos.',
        moduleLabel: 'Tablero Laravel',
        src: '/images/projects/notificaciones-stock/tablero.webp',
        alt: 'Captura del tablero de alertas de stock bajo en Tecnofilm',
        isPlaceholder: true,
      },
      {
        id: 'stock-2',
        title: 'Vista por grupos consolidados',
        caption: 'Seguimiento multi-almacén integrado al ERP corporativo.',
        moduleLabel: 'Integración ERP',
        src: '/images/projects/notificaciones-stock/grupos-consolidados.webp',
        alt: 'Captura de grupos consolidados de inventario en SQL Server',
        isPlaceholder: true,
      },
      {
        id: 'stock-3',
        title: 'Correo de notificación automática',
        caption: 'Alerta enviada a los responsables cuando un producto cae debajo del mínimo.',
        moduleLabel: 'Alertas Correo',
        src: '/images/projects/notificaciones-stock/correo-alerta.webp',
        alt: 'Captura del correo automático de notificación de stock bajo',
        isPlaceholder: true,
      },
      {
        id: 'stock-4',
        title: 'Exportación de reporte en Excel',
        caption: 'Archivo tabular generado desde el tablero para gestión operativa.',
        moduleLabel: 'Reportes Excel',
        src: '/images/projects/notificaciones-stock/reporte-excel.webp',
        alt: 'Captura del reporte Excel exportado desde el sistema de notificaciones',
        isPlaceholder: true,
      },
    ],
    repoUrl: 'https://github.com/ManuelRisco/sistema-notificaciones',
  },
  {
    slug: 'sistema-documental',
    shortTitle: 'Sistema de Gestión Documental',
    title: 'Sistema de Gestión Documental',
    architectureType: 'Arquitectura en Capas + OCR Asíncrono',
    summary:
      'Aplicación web para el registro, clasificación, versionado inmutable y búsqueda de documentos internos con Spring Boot, Angular 21, MariaDB y Tesseract OCR usando Tess4J.',
    overview:
      'Plataforma interna orientada a centralizar el ciclo documental con versionado inmutable, detección de duplicados mediante SHA-256, control de acceso por roles/departamentos/confidencialidad, extracción automática de texto en español con Tesseract OCR (Tess4J) y búsqueda rápida sobre índices FULLTEXT en MariaDB.',
    problem:
      'El almacenamiento en carpetas compartidas provoca pérdida de historial por sobrescritura, archivos repetidos y dificultad para encontrar información dentro de documentos escaneados.',
    solution:
      'Se desarrolló un backend en Spring Boot integrado con Angular 21 y MariaDB que procesa de manera asíncrona documentos escaneados mediante Tesseract OCR (Tess4J), registra auditoría y habilita búsquedas por contenido FULLTEXT.',
    coverImage: '/images/projects/sistema-documental/portada.webp',
    coverIsPlaceholder: true,
    coverAlt: 'Vista principal del Sistema de Gestión Documental',
    technologies: [
      { name: 'Spring Boot', iconKey: 'spring-boot', role: 'Backend API REST, seguridad, versionado y pipeline asíncrono' },
      { name: 'Angular 21', iconKey: 'angular', role: 'Interfaz web para carga, clasificación y búsqueda documental' },
      { name: 'MariaDB', iconKey: 'mariadb', role: 'Persistencia de metadatos, versiones, auditoría e índices FULLTEXT' },
      { name: 'Tesseract OCR (Tess4J)', iconKey: 'tesseract', role: 'Reconocimiento óptico de caracteres en español en segundo plano' },
    ],
    features: [
      {
        title: 'Versionado inmutable',
        description: 'Cada actualización conserva íntegras las versiones previas junto con su trazabilidad.',
        icon: 'layers',
      },
      {
        title: 'OCR en español con Tess4J',
        description: 'Extracción asíncrona de texto desde documentos escaneados mediante Tesseract OCR.',
        icon: 'cpu',
      },
      {
        title: 'Búsqueda FULLTEXT en MariaDB',
        description: 'Consultas rápidas por contenido textual combinado con filtros de departamento.',
        icon: 'search',
      },
      {
        title: 'Seguridad y deduplicación SHA-256',
        description: 'Detección de archivos duplicados, protección CSRF, control por roles y módulo de auditoría.',
        icon: 'shield',
      },
    ],
    architectureDiagram: {
      title: 'Arquitectura general — Sistema de Gestión Documental',
      subtitle: 'Interfaz Angular 21, API Spring Boot con seguridad y OCR asíncrono vía Tess4J sobre MariaDB.',
      viewBoxWidth: 960,
      viewBoxHeight: 410,
      nodes: [
        {
          id: 'fe',
          label: 'Angular 21',
          sublabel: 'Interfaz Documental',
          kind: 'client',
          x: 120,
          y: 210,
          width: 170,
          height: 66,
        },
        {
          id: 'core',
          label: 'Spring Boot',
          sublabel: 'Seguridad · SHA-256 · Auditoría',
          kind: 'service',
          x: 420,
          y: 210,
          width: 210,
          height: 74,
        },
        {
          id: 'ocr',
          label: 'Tesseract OCR (Tess4J)',
          sublabel: 'Extracción asíncrona ES',
          kind: 'worker',
          x: 740,
          y: 105,
          width: 200,
          height: 66,
        },
        {
          id: 'db',
          label: 'MariaDB',
          sublabel: 'Versiones, Auditoría & FULLTEXT',
          kind: 'database',
          x: 740,
          y: 300,
          width: 200,
          height: 70,
        },
      ],
      edges: [
        { from: 'fe', to: 'core', label: 'API REST / CSRF' },
        { from: 'core', to: 'ocr', label: 'Cola Asíncrona' },
        { from: 'ocr', to: 'db', label: 'Texto indexado' },
        { from: 'core', to: 'db', label: 'Versionado & FULLTEXT', bidirectional: true },
      ],
    },
    flowDiagram: {
      id: 'doc-ocr-flow',
      title: 'Flujo de registro, OCR con Tess4J e indexación FULLTEXT',
      subtitle: 'Desde la carga del archivo hasta quedar disponible en el buscador interno.',
      steps: [
        {
          step: '01',
          title: 'Carga y validación SHA-256',
          actor: 'Angular 21 + Spring Boot',
          description: 'Verifica permisos, departamento y huella SHA-256 para evitar duplicados.',
          badge: 'Ingesta',
        },
        {
          step: '02',
          title: 'Versionado y auditoría',
          actor: 'MariaDB',
          description: 'Almacena la nueva versión inmutable y registra la acción en el historial de auditoría.',
          badge: 'Inmutable',
        },
        {
          step: '03',
          title: 'OCR asíncrono en español',
          actor: 'Tesseract (Tess4J)',
          description: 'Extrae el texto del documento en segundo plano sin bloquear la navegación del usuario.',
          badge: 'OCR',
        },
        {
          step: '04',
          title: 'Búsqueda FULLTEXT',
          actor: 'MariaDB FULLTEXT',
          description: 'Indexa el contenido extraído para búsquedas instantáneas respetando el nivel de confidencialidad.',
          badge: 'Búsqueda',
        },
      ],
    },
    videos: [
      {
        id: 'doc-video-1',
        title: 'Demostración de carga documental, OCR con Tess4J y búsqueda FULLTEXT',
        description:
          'Espacio preparado para mostrar en video la subida de archivos, detección de duplicados, historial de versiones y búsqueda.',
        src: '/videos/projects/sistema-documental/demo-principal.mp4',
        alt: 'Video demostrativo del Sistema de Gestión Documental',
        durationLabel: 'Demo en video',
        isPlaceholder: true,
      },
    ],
    gallery: [
      {
        id: 'doc-1',
        title: 'Buscador FULLTEXT y listado documental',
        caption: 'Búsqueda por contenido interno filtrada por departamento y confidencialidad.',
        moduleLabel: 'Angular 21',
        src: '/images/projects/sistema-documental/buscador.webp',
        alt: 'Captura del buscador FULLTEXT en el Sistema de Gestión Documental',
        isPlaceholder: true,
      },
      {
        id: 'doc-2',
        title: 'Carga de documentos y detección SHA-256',
        caption: 'Clasificación y validación preventiva de archivos duplicados.',
        moduleLabel: 'Ingesta · SHA-256',
        src: '/images/projects/sistema-documental/registro-sha256.webp',
        alt: 'Captura del formulario de carga y validación SHA-256 del sistema documental',
        isPlaceholder: true,
      },
      {
        id: 'doc-3',
        title: 'Historial de versiones y texto OCR',
        caption: 'Consulta de versiones inmutables y texto extraído por Tesseract (Tess4J).',
        moduleLabel: 'Tess4J · Versionado',
        src: '/images/projects/sistema-documental/versionado-ocr.webp',
        alt: 'Captura del historial de versiones inmutables y texto extraído por OCR',
        isPlaceholder: true,
      },
      {
        id: 'doc-4',
        title: 'Módulo de auditoría y accesos',
        caption: 'Trazabilidad de acciones por rol, departamento y nivel de acceso.',
        moduleLabel: 'Seguridad & Auditoría',
        src: '/images/projects/sistema-documental/auditoria.webp',
        alt: 'Captura del módulo de auditoría y control de accesos del sistema documental',
        isPlaceholder: true,
      },
    ],
    repoUrl: 'https://github.com/ManuelRisco/sistema-gestion-documental',
  },
];

export const PROJECT_SLUGS: readonly string[] = PROJECTS.map((project) => project.slug);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  const previous = index > 0 ? PROJECTS[index - 1] : null;
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;
  return { previous, next };
}
