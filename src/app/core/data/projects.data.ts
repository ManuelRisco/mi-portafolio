import { Project } from '../models/project.model';

export const PROJECTS: readonly Project[] = [
  {
    id: 'eco-pizza',
    slug: 'eco-pizza',
    order: 1,
    shortTitle: 'Eco Pizza',
    title: 'Eco Pizza — Plataforma Web E-commerce y Gestión Comercial',
    category: 'Plataforma Web E-commerce y Gestión Comercial',
    summary:
      'Plataforma web para la operación de un restaurante y la gestión de ventas online, integrando administración comercial, control de inventario, gestión de costos y emisión de comprobantes electrónicos.',
    overview:
      'Eco Pizza es una plataforma integral diseñada para centralizar la venta online y la operación comercial interna de un restaurante. Une el catálogo público y el flujo de pedidos con módulos administrativos para inventario, formulación de recetas, cálculo de costos y emisión formal de comprobantes electrónicos.',
    problem:
      'En restaurantes que operan con canales digitales y punto administrativo separado, el control de insumos por receta, la actualización real de costos y la emisión ordenada de boletas, facturas y notas de crédito suelen fragmentarse en hojas de cálculo o herramientas desconectadas.',
    objectives: [
      'Unificar la tienda online y la gestión comercial del restaurante en una sola plataforma web.',
      'Controlar el inventario y vincular cada producto con sus recetas, costos de insumos y márgenes de precio.',
      'Soportar emisión y anulación controlada de boletas, facturas y notas de crédito.',
      'Asegurar el acceso mediante autenticación JWT, Google OAuth2 y recuperación de contraseña por OTP.',
      'Garantizar estabilidad mediante pruebas automatizadas de integración, cobertura y análisis estático.',
    ],
    solution:
      'Se estructuró una arquitectura cliente-servidor con frontend en Angular 20 y backend en Spring Boot 4 (Java 21) compilado con Gradle, respaldado por SQL Server. El despliegue se orquesta con Docker y Nginx como proxy inverso y servidor de estáticos, incorporando caché, envío de correos y una suite de calidad con Testcontainers, JUnit 5, JaCoCo y SonarQube.',
    coverImage: '/images/projects/eco-pizza/portada.webp',
    coverIsPlaceholder: true,
    coverAlt: 'Vista principal de Eco Pizza — Plataforma Web E-commerce y Gestión Comercial',
    primaryTechnologies: [
      { name: 'Java 21', iconKey: 'java' },
      { name: 'Spring Boot 4', iconKey: 'spring-boot' },
      { name: 'Angular 20', iconKey: 'angular' },
      { name: 'SQL Server', iconKey: 'sql-server' },
      { name: 'Docker', iconKey: 'docker' },
    ],
    allTechnologies: [
      { name: 'Java 21', iconKey: 'java', role: 'Lenguaje principal del backend y lógica de negocio' },
      { name: 'Spring Boot 4', iconKey: 'spring-boot', role: 'API REST, seguridad, caché y orquestación' },
      { name: 'Gradle', iconKey: 'gradle', role: 'Gestión de dependencias y automatización de compilación' },
      { name: 'Angular 20', iconKey: 'angular', role: 'Aplicación web cliente y panel administrativo' },
      { name: 'SQL Server', iconKey: 'sql-server', role: 'Persistencia transaccional de ventas, recetas e inventario' },
      { name: 'Docker', iconKey: 'docker', role: 'Contenerización de servicios y entorno de pruebas' },
      { name: 'Nginx', iconKey: 'nginx', role: 'Proxy inverso y servicio optimizado del frontend' },
      { name: 'JUnit 5', iconKey: 'junit', role: 'Pruebas unitarias y de integración en backend' },
      { name: 'Testcontainers', iconKey: 'testcontainers', role: 'Pruebas de integración sobre instancia real en contenedor' },
      { name: 'SonarQube', iconKey: 'sonarqube', role: 'Análisis continuo de calidad y mantenibilidad (con JaCoCo)' },
    ],
    features: [
      {
        title: 'Autenticación JWT y Google OAuth2',
        description:
          'Inicio de sesión stateless basado en tokens JWT junto con acceso federado mediante Google OAuth2.',
        icon: 'shield',
      },
      {
        title: 'Recuperación mediante OTP',
        description:
          'Flujo seguro de restablecimiento de contraseña respaldado por códigos OTP enviados por correo.',
        icon: 'lock',
      },
      {
        title: 'Productos e inventario',
        description:
          'Administración del catálogo comercial, disponibilidad de ítems y control de existencias de insumos.',
        icon: 'database',
      },
      {
        title: 'Recetas, costos y precios',
        description:
          'Cálculo estructurado de costos por receta para respaldar la definición de precios de venta.',
        icon: 'layers',
      },
      {
        title: 'Comprobantes electrónicos',
        description:
          'Emisión y anulación de boletas, facturas y notas de crédito vinculadas a cada operación de venta.',
        icon: 'file-text',
      },
      {
        title: 'Sistema de caché y correos',
        description:
          'Almacenamiento en caché para consultas frecuentes y notificaciones automáticas por correo electrónico.',
        icon: 'bell',
      },
      {
        title: 'Pruebas con Testcontainers y JUnit 5',
        description:
          'Validación automatizada de lógica de negocio y persistencia real mediante contenedores efímeros.',
        icon: 'code',
      },
      {
        title: 'Cobertura JaCoCo y SonarQube',
        description:
          'Inspección continua de cobertura de pruebas y reglas de calidad estática sobre el código fuente.',
        icon: 'sparkles',
      },
    ],
    architectureSummary: [
      'El tráfico de usuarios entra a través de Nginx, que entrega la aplicación Angular 20 y enruta las peticiones hacia la API REST de Spring Boot 4.',
      'El backend modulariza seguridad (JWT/OAuth2/OTP), gestión comercial, costos/recetas, comprobantes electrónicos, caché y mensajería SMTP.',
      'La capa de persistencia transaccional opera sobre Microsoft SQL Server, manteniendo consistencia entre pedidos, movimientos de inventario y documentos emitidos.',
    ],
    architectureDiagram: {
      title: 'Arquitectura general — Eco Pizza',
      subtitle: 'Comunicación entre cliente web, proxy inverso, API Spring Boot, caché, servicios auxiliares y SQL Server.',
      viewBoxWidth: 960,
      viewBoxHeight: 440,
      nodes: [
        {
          id: 'client',
          label: 'Angular 20',
          sublabel: 'Tienda Web & Admin',
          kind: 'client',
          x: 120,
          y: 220,
          width: 170,
          height: 68,
        },
        {
          id: 'nginx',
          label: 'Nginx',
          sublabel: 'Proxy Inverso / Docker',
          kind: 'gateway',
          x: 340,
          y: 220,
          width: 165,
          height: 68,
        },
        {
          id: 'api',
          label: 'Spring Boot 4 API',
          sublabel: 'Java 21 · REST & Seguridad',
          kind: 'service',
          x: 590,
          y: 220,
          width: 195,
          height: 76,
        },
        {
          id: 'oauth',
          label: 'Google OAuth2',
          sublabel: 'Autenticación externa',
          kind: 'external',
          x: 590,
          y: 72,
          width: 175,
          height: 62,
        },
        {
          id: 'smtp',
          label: 'Servicio Correo',
          sublabel: 'OTP y notificaciones',
          kind: 'external',
          x: 840,
          y: 95,
          width: 175,
          height: 62,
        },
        {
          id: 'cache',
          label: 'Capa de Caché',
          sublabel: 'Lecturas frecuentes',
          kind: 'worker',
          x: 840,
          y: 220,
          width: 175,
          height: 64,
        },
        {
          id: 'db',
          label: 'SQL Server',
          sublabel: 'Inventario, Ventas & Comprobantes',
          kind: 'database',
          x: 840,
          y: 355,
          width: 185,
          height: 70,
        },
      ],
      edges: [
        { from: 'client', to: 'nginx', label: 'HTTPS' },
        { from: 'nginx', to: 'api', label: 'API REST / JWT' },
        { from: 'api', to: 'oauth', label: 'OAuth2', bidirectional: true },
        { from: 'api', to: 'smtp', label: 'Envío OTP / Avisos' },
        { from: 'api', to: 'cache', label: 'Get / Put', bidirectional: true },
        { from: 'api', to: 'db', label: 'JDBC / Transacciones', bidirectional: true },
      ],
      pendingNotes: [
        'Detalle del proveedor tributario externo de facturación (OSE/SUNAT) pendiente de documentación.',
      ],
    },
    modules: [
      {
        name: 'Seguridad e Identidad',
        layer: 'Backend · Spring Security',
        description: 'Emisión/validación de JWT, integración con Google OAuth2 y recuperación de contraseñas por código OTP.',
      },
      {
        name: 'Catálogo, Recetas e Inventario',
        layer: 'Backend & Frontend',
        description: 'Gestión de productos, insumos, cálculo de costos basados en recetas y control de stock.',
      },
      {
        name: 'Ventas y Comprobantes',
        layer: 'Backend · Transaccional',
        description: 'Registro de pedidos, generación y anulación de boletas, facturas y notas de crédito.',
      },
      {
        name: 'Notificaciones y Caché',
        layer: 'Infraestructura Backend',
        description: 'Envío de correos transaccionales y cacheo de recursos consultados con frecuencia.',
      },
    ],
    flowDiagrams: [
      {
        id: 'eco-auth-flow',
        title: 'Flujo de autenticación y seguridad (JWT, OAuth2 y OTP)',
        subtitle: 'Secuencia de ingreso estándar, acceso federado y recuperación de credenciales.',
        steps: [
          {
            step: '01',
            title: 'Solicitud de acceso',
            actor: 'Angular 20',
            description: 'El usuario inicia sesión con credenciales locales, solicita acceso mediante Google OAuth2 o pide recuperar su contraseña.',
            badge: 'Cliente',
          },
          {
            step: '02',
            title: 'Verificación o envío de OTP',
            actor: 'Spring Boot Security',
            description: 'Valida credenciales o token de Google; en recuperación, genera un código temporal OTP y lo envía al correo registrado.',
            badge: 'Seguridad',
          },
          {
            step: '03',
            title: 'Emisión de token JWT',
            actor: 'Backend API',
            description: 'Tras validar la identidad o el OTP, emite el JWT con los permisos correspondientes para consumir rutas protegidas.',
            badge: 'JWT',
          },
          {
            step: '04',
            title: 'Autorización por petición',
            actor: 'Filtro JWT',
            description: 'Cada llamada subsecuente pasa por Nginx y es validada stateless en el backend antes de ejecutar lógica de negocio.',
            badge: 'Stateless',
          },
        ],
      },
      {
        id: 'eco-sales-flow',
        title: 'Flujo de ventas y comprobantes electrónicos',
        subtitle: 'Desde la confirmación del pedido hasta la emisión o anulación mediante nota de crédito.',
        steps: [
          {
            step: '01',
            title: 'Registro de venta y validación',
            actor: 'Módulo Comercial',
            description: 'Se registra el pedido online o interno verificando precios vigentes, costos asociados y disponibilidad de inventario.',
            badge: 'Pedido',
          },
          {
            step: '02',
            title: 'Actualización transaccional',
            actor: 'SQL Server',
            description: 'La operación persiste el detalle de venta y descuenta existencias en una transacción consistente.',
            badge: 'ACID',
          },
          {
            step: '03',
            title: 'Emisión del comprobante',
            actor: 'Módulo Comprobantes',
            description: 'Genera la boleta o factura electrónica asociada al pedido y dispara la notificación por correo al cliente.',
            badge: 'Boleta / Factura',
          },
          {
            step: '04',
            title: 'Anulación y nota de crédito',
            actor: 'Gestión Post-venta',
            description: 'Ante devolución o anulación, emite la nota de crédito vinculada y actualiza el estado contable del comprobante.',
            badge: 'Nota de Crédito',
          },
        ],
      },
    ],
    deepDiveSections: [
      {
        id: 'comunicacion-capas',
        title: 'Comunicación entre frontend, backend y base de datos',
        badge: 'Integración',
        paragraphs: [
          'La SPA en Angular 20 se comunica de forma desacoplada con la API REST en Spring Boot 4 a través de Nginx, enviando cabeceras de autorización JWT en operaciones autenticadas.',
          'Dentro del backend, los controladores delegan en servicios de dominio que coordinan caché en memoria/capa configurada, envío asíncrono o directo de notificaciones por correo y acceso transaccional hacia SQL Server.',
        ],
      },
      {
        id: 'estrategia-pruebas',
        title: 'Estrategia de pruebas y calidad de código',
        badge: 'QA & CI',
        paragraphs: [
          'La estrategia de verificación combina pruebas unitarias con JUnit 5 y pruebas de integración ejecutadas contra instancias reales mediante Testcontainers, evitando falsos positivos propios de bases en memoria que difieren de SQL Server.',
          'Las métricas de cobertura generadas con JaCoCo se integran con SonarQube para inspeccionar deuda técnica, code smells y vulnerabilidades potenciales.',
        ],
        bullets: [
          'JUnit 5 para pruebas de reglas de negocio, costos y flujos de comprobantes.',
          'Testcontainers para validar consultas reales y transacciones en entorno Dockerizado.',
          'JaCoCo + SonarQube para trazabilidad de cobertura y análisis estático.',
        ],
        pendingNote:
          'Porcentaje exacto de cobertura y reportes de SonarQube pendientes de publicación tras consolidar la captura del dashboard.',
      },
    ],
    gallery: [
      {
        id: 'eco-1',
        title: 'Vista principal y catálogo comercial',
        caption: 'Presentación del catálogo online para clientes y acceso a la plataforma.',
        moduleLabel: 'Frontend · Angular 20',
        src: '/images/projects/eco-pizza/catalogo.webp',
        alt: 'Captura pendiente del catálogo principal de Eco Pizza',
        isPlaceholder: true,
      },
      {
        id: 'eco-2',
        title: 'Panel de inventario, recetas y costos',
        caption: 'Administración de insumos, composición de recetas y cálculo de costos de venta.',
        moduleLabel: 'Gestión Comercial',
        src: '/images/projects/eco-pizza/recetas-costos.webp',
        alt: 'Captura pendiente del módulo de recetas y costos de Eco Pizza',
        isPlaceholder: true,
      },
      {
        id: 'eco-3',
        title: 'Módulo de comprobantes electrónicos',
        caption: 'Emisión y gestión de boletas, facturas y notas de crédito.',
        moduleLabel: 'Facturación',
        src: '/images/projects/eco-pizza/comprobantes.webp',
        alt: 'Captura pendiente del módulo de comprobantes electrónicos de Eco Pizza',
        isPlaceholder: true,
      },
      {
        id: 'eco-4',
        title: 'Reporte de calidad y cobertura',
        caption: 'Resultados de pruebas con Testcontainers/JUnit 5 y análisis en SonarQube.',
        moduleLabel: 'Calidad · JaCoCo / SonarQube',
        src: '/images/projects/eco-pizza/sonarqube.webp',
        alt: 'Captura pendiente del reporte de SonarQube de Eco Pizza',
        isPlaceholder: true,
      },
    ],
    technicalDecisions: [
      {
        title: 'Contenerización con Docker y Nginx como punto de entrada',
        context: 'Se requería unificar la entrega del frontend Angular 20 y la API Spring Boot en producción.',
        decision: 'Desplegar contenedores coordinados donde Nginx sirve los archivos compilados y actúa como proxy inverso hacia el backend.',
        tradeoff: 'Simplifica políticas de enrutamiento y despliegue, a cambio de mantener sincronizada la configuración del proxy.',
      },
      {
        title: 'Testcontainers frente a bases en memoria (H2)',
        context: 'SQL Server presenta comportamientos de tipos y transacciones propios que no siempre replica H2.',
        decision: 'Ejecutar pruebas de integración críticas sobre contenedores reales con Testcontainers y JUnit 5.',
        tradeoff: 'Mayor tiempo de arranque en suites de integración, compensado por mayor confianza en producción.',
      },
      {
        title: 'Autenticación híbrida JWT + Google OAuth2 + OTP',
        context: 'El sistema atiende tanto a clientes finales como a administradores comerciales.',
        decision: 'Separar el acceso federado rápido con OAuth2 del flujo estándar JWT y asegurar recuperación mediante OTP por correo.',
      },
    ],
    challenges: [
      'Mantener sincronizados los cálculos de costos de recetas frente a cambios en precios de insumos.',
      'Garantizar consistencia transaccional entre el registro de venta, descuento de stock y generación o anulación de comprobantes.',
      'Coordinar pruebas de integración reproducibles con dependencias externas en Docker.',
    ],
    externalLinks: [
      {
        label: 'Repositorio en GitHub',
        url: 'https://github.com/ManuelRisco/ECO_PIZZA',
        kind: 'github',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'notificaciones-stock',
    slug: 'notificaciones-stock',
    order: 2,
    shortTitle: 'Notificaciones de Stock — Tecnofilm',
    title: 'Sistema de Notificaciones de Stock — Tecnofilm',
    category: 'Integración ERP y Automatización Empresarial',
    summary:
      'Aplicación web y proceso CLI programable conectado al ERP corporativo mediante SQL Server para monitorear niveles mínimos de inventario.',
    overview:
      'Solución desarrollada para Tecnofilm S.A.C. que combina un proceso CLI automatizable y un tablero web administrativo conectado directamente a la base de datos SQL Server del ERP corporativo. Su propósito es detectar quiebres o umbrales mínimos de stock por almacén, categoría y grupos consolidados, notificando oportunamente por correo y permitiendo exportar reportes Excel.',
    problem:
      'La revisión manual de niveles mínimos de inventario en múltiples almacenes y agrupaciones de artículos dentro del ERP consume tiempo operativo y expone a reposiciones tardías o alertas repetidas cuando no existe un control centralizado de ejecuciones.',
    objectives: [
      'Monitorear automáticamente niveles mínimos de stock por almacén, categoría y grupos consolidados.',
      'Integrarse directamente con el ERP corporativo en Microsoft SQL Server sin duplicar maestros manualmente.',
      'Enviar alertas consolidadas por correo electrónico evitando envíos duplicados ante ejecuciones periódicas.',
      'Garantizar exclusión mutua entre ejecuciones programadas del CLI mediante bloqueo de concurrencia.',
      'Proveer un tablero web protegido con permisos del ERP y exportación de reportes en formato Excel.',
    ],
    solution:
      'Se implementó un sistema dual en PHP 8.2 sobre Apache compuesto por un tablero web (JavaScript + PhpSpreadsheet) y un script CLI programable conectado mediante el controlador nativo `sqlsrv` a SQL Server. El CLI emplea `flock` para bloqueo de concurrencia, banderas de ejecución para evitar notificaciones duplicadas y PHPMailer para el despacho automático de alertas.',
    coverImage: '/images/projects/notificaciones-stock/portada.webp',
    coverIsPlaceholder: true,
    coverAlt: 'Vista principal del Sistema de Notificaciones de Stock — Tecnofilm',
    primaryTechnologies: [
      { name: 'PHP 8.2', iconKey: 'php' },
      { name: 'SQL Server', iconKey: 'sql-server' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Apache', iconKey: 'apache' },
    ],
    allTechnologies: [
      { name: 'PHP 8.2', iconKey: 'php', role: 'Lógica de tablero web y motor del proceso CLI programable' },
      { name: 'SQL Server', iconKey: 'sql-server', role: 'Base de datos del ERP corporativo consultada vía sqlsrv' },
      { name: 'JavaScript', iconKey: 'javascript', role: 'Interactividad y filtros del tablero de monitoreo' },
      { name: 'PHPMailer', iconKey: 'phpmailer', role: 'Construcción y envío SMTP de alertas de stock' },
      { name: 'PhpSpreadsheet', iconKey: 'phpspreadsheet', role: 'Generación y exportación de reportes Excel' },
      { name: 'Apache', iconKey: 'apache', role: 'Servidor web de la interfaz operativa' },
    ],
    features: [
      {
        title: 'Monitoreo multi-nivel',
        description:
          'Evaluación de stock mínimo por almacén individual, categoría de producto y grupos consolidados.',
        icon: 'layers',
      },
      {
        title: 'Integración directa vía sqlsrv',
        description:
          'Conexión nativa desde PHP 8.2 hacia Microsoft SQL Server para consultar datos actualizados del ERP.',
        icon: 'database',
      },
      {
        title: 'Proceso CLI programable',
        description:
          'Ejecución desatendida mediante tareas programadas del sistema operativo para vigilancia continua.',
        icon: 'terminal',
      },
      {
        title: 'Bloqueo de concurrencia (flock)',
        description:
          'Evita ejecuciones simultáneas superpuestas del proceso CLI cuando una corrida sigue activa.',
        icon: 'lock',
      },
      {
        title: 'Prevención de duplicados',
        description:
          'Control de banderas de ejecución para impedir alertas repetidas sobre una misma condición ya notificada.',
        icon: 'shield',
      },
      {
        title: 'Alertas con PHPMailer',
        description:
          'Notificaciones estructuradas por correo electrónico hacia los responsables de compras o almacén.',
        icon: 'mail',
      },
      {
        title: 'Tablero con permisos del ERP',
        description:
          'Visualización de alertas y estado de inventario respetando los permisos definidos en el ERP.',
        icon: 'eye',
      },
      {
        title: 'Exportación Excel (PhpSpreadsheet)',
        description:
          'Descarga de reportes estructurados en Excel para análisis y seguimiento operativo.',
        icon: 'file-text',
      },
    ],
    architectureSummary: [
      'El sistema convive en el servidor Apache con dos puntos de entrada: el tablero web para usuarios autorizados y el proceso CLI ejecutado por el programador de tareas.',
      'Ambos consultan Microsoft SQL Server mediante la extensión `sqlsrv` respetando las reglas y permisos del ERP corporativo.',
      'El proceso CLI coordina un archivo lock (`flock`), actualiza banderas de estado/ejecución y delega el despacho de correos a PHPMailer, mientras el tablero web permite exportar vistas en Excel mediante PhpSpreadsheet.',
    ],
    architectureDiagram: {
      title: 'Arquitectura general — Sistema de Notificaciones de Stock',
      subtitle: 'Integración de tablero web Apache, proceso CLI programado con flock, SQL Server del ERP, SMTP y reportes Excel.',
      viewBoxWidth: 960,
      viewBoxHeight: 430,
      nodes: [
        {
          id: 'scheduler',
          label: 'Programador Tareas',
          sublabel: 'Cron / Task Scheduler',
          kind: 'external',
          x: 120,
          y: 120,
          width: 175,
          height: 62,
        },
        {
          id: 'cli',
          label: 'Proceso CLI (PHP 8.2)',
          sublabel: 'flock · Banderas ejecución',
          kind: 'worker',
          x: 370,
          y: 120,
          width: 195,
          height: 68,
        },
        {
          id: 'mail',
          label: 'PHPMailer / SMTP',
          sublabel: 'Alertas por correo',
          kind: 'external',
          x: 660,
          y: 80,
          width: 175,
          height: 62,
        },
        {
          id: 'user',
          label: 'Usuario Corporativo',
          sublabel: 'Navegador Web',
          kind: 'client',
          x: 120,
          y: 310,
          width: 175,
          height: 62,
        },
        {
          id: 'web',
          label: 'Tablero Web Apache',
          sublabel: 'PHP 8.2 · JS · Permisos ERP',
          kind: 'service',
          x: 370,
          y: 310,
          width: 195,
          height: 70,
        },
        {
          id: 'excel',
          label: 'PhpSpreadsheet',
          sublabel: 'Exportación Excel',
          kind: 'worker',
          x: 660,
          y: 350,
          width: 175,
          height: 62,
        },
        {
          id: 'erp-db',
          label: 'SQL Server (ERP)',
          sublabel: 'Extensión sqlsrv',
          kind: 'database',
          x: 780,
          y: 215,
          width: 185,
          height: 72,
        },
      ],
      edges: [
        { from: 'scheduler', to: 'cli', label: 'Ejecuta' },
        { from: 'cli', to: 'mail', label: 'Notifica alertas' },
        { from: 'cli', to: 'erp-db', label: 'sqlsrv', bidirectional: true },
        { from: 'user', to: 'web', label: 'HTTP / Sesión' },
        { from: 'web', to: 'excel', label: 'Genera .xlsx' },
        { from: 'web', to: 'erp-db', label: 'sqlsrv / Permisos', bidirectional: true },
      ],
    },
    modules: [
      {
        name: 'Conector ERP SQL Server',
        layer: 'Acceso a Datos · sqlsrv',
        description: 'Ejecución de consultas sobre almacenes, categorías, grupos consolidados y permisos del ERP.',
      },
      {
        name: 'Motor CLI de Monitoreo',
        layer: 'Proceso Batch · PHP CLI',
        description: 'Verificación periódica con bloqueo `flock` y gestión de banderas de ejecución.',
      },
      {
        name: 'Despachador de Alertas',
        layer: 'Mensajería · PHPMailer',
        description: 'Formateo y envío de notificaciones sin duplicar avisos ya emitidos.',
      },
      {
        name: 'Tablero y Exportador',
        layer: 'Web · Apache + JS + PhpSpreadsheet',
        description: 'Consulta visual filtrada por permisos y descarga de reportes en hojas de cálculo Excel.',
      },
    ],
    flowDiagrams: [
      {
        id: 'stock-cli-flow',
        title: 'Flujo del proceso CLI, concurrencia y prevención de duplicados',
        subtitle: 'Garantía de ejecución única, evaluación de umbrales mínimos y control por banderas.',
        steps: [
          {
            step: '01',
            title: 'Adquisición de bloqueo flock',
            actor: 'Proceso CLI',
            description: 'Al iniciar, el script solicita un bloqueo exclusivo no bloqueante mediante `flock`; si otra instancia sigue activa, finaliza limpiamente.',
            badge: 'Concurrencia',
          },
          {
            step: '02',
            title: 'Consulta de inventario al ERP',
            actor: 'SQL Server (sqlsrv)',
            description: 'Evalúa saldos actuales frente a mínimos configurados por almacén, categoría y grupos consolidados.',
            badge: 'ERP',
          },
          {
            step: '03',
            title: 'Filtro por banderas de ejecución',
            actor: 'Control de Estado',
            description: 'Verifica las banderas registradas para determinar qué ítems requieren nueva alerta y evitar correos repetidos.',
            badge: 'Sin duplicados',
          },
          {
            step: '04',
            title: 'Envío de alerta y actualización',
            actor: 'PHPMailer',
            description: 'Despacha la notificación por correo, actualiza las banderas de ejecución y libera el bloqueo al concluir.',
            badge: 'SMTP',
          },
        ],
      },
      {
        id: 'stock-board-flow',
        title: 'Flujo del tablero de monitoreo y exportación de reportes',
        subtitle: 'Acceso controlado por permisos del ERP y generación de Excel bajo demanda.',
        steps: [
          {
            step: '01',
            title: 'Validación de usuario y permisos',
            actor: 'Tablero Web',
            description: 'Comprueba la identidad y el nivel de autorización heredado de los permisos configurados en el ERP.',
            badge: 'Permisos ERP',
          },
          {
            step: '02',
            title: 'Visualización consolidada',
            actor: 'PHP + JavaScript',
            description: 'Presenta los artículos bajo stock mínimo agrupados por almacén, categoría o grupo consolidado.',
            badge: 'Tablero',
          },
          {
            step: '03',
            title: 'Exportación a Excel',
            actor: 'PhpSpreadsheet',
            description: 'Compila el conjunto de resultados activos en un archivo Excel formateado listo para descarga inmediata.',
            badge: '.XLSX',
          },
        ],
      },
    ],
    deepDiveSections: [
      {
        id: 'integracion-erp',
        title: 'Integración con el ERP corporativo y control de concurrencia',
        badge: 'ERP & CLI',
        paragraphs: [
          'La integración mediante la extensión oficial `sqlsrv` permite consultar directamente las estructuras de inventario y permisos en Microsoft SQL Server sin introducir capas intermedias pesadas ni sincronizaciones manuales.',
          'Debido a que el proceso CLI puede ejecutarse con frecuencias cortas desde el programador del sistema, combinar `flock` (bloqueo a nivel de archivo del SO) con banderas de ejecución persistentes impide tanto condiciones de carrera como el envío reiterado de correos ante un mismo quiebre de stock.',
        ],
      },
    ],
    gallery: [
      {
        id: 'stock-1',
        title: 'Tablero principal de alertas de stock',
        caption: 'Listado operativo de ítems por debajo del mínimo según almacén, categoría y grupo consolidado.',
        moduleLabel: 'Tablero Web · PHP / JS',
        src: '/images/projects/notificaciones-stock/tablero.webp',
        alt: 'Captura pendiente del tablero principal del Sistema de Notificaciones de Stock',
        isPlaceholder: true,
      },
      {
        id: 'stock-2',
        title: 'Vista por grupos consolidados y almacenes',
        caption: 'Agrupación multi-almacén para evaluación integral de reposición.',
        moduleLabel: 'Integración ERP',
        src: '/images/projects/notificaciones-stock/grupos-consolidados.webp',
        alt: 'Captura pendiente de grupos consolidados de stock',
        isPlaceholder: true,
      },
      {
        id: 'stock-3',
        title: 'Ejemplo de correo de alerta automática',
        caption: 'Plantilla enviada por PHPMailer con detalle de productos críticos.',
        moduleLabel: 'Alertas · PHPMailer',
        src: '/images/projects/notificaciones-stock/correo-alerta.webp',
        alt: 'Captura pendiente del correo de alerta automática',
        isPlaceholder: true,
      },
      {
        id: 'stock-4',
        title: 'Reporte exportado en Excel',
        caption: 'Archivo generado mediante PhpSpreadsheet con formato tabular listo para gestión.',
        moduleLabel: 'Reportes · PhpSpreadsheet',
        src: '/images/projects/notificaciones-stock/reporte-excel.webp',
        alt: 'Captura pendiente del reporte Excel generado con PhpSpreadsheet',
        isPlaceholder: true,
      },
    ],
    technicalDecisions: [
      {
        title: 'Controlador nativo sqlsrv sobre PHP 8.2',
        context: 'El ERP corporativo reside en Microsoft SQL Server dentro de la infraestructura de la empresa.',
        decision: 'Utilizar `sqlsrv` directamente para optimizar consultas parametrizadas y compatibilidad con tipos de SQL Server.',
      },
      {
        title: 'Exclusión mutua con flock + banderas persistentes',
        context: 'Un script programado puede dispararse antes de que concluya una ejecución lenta previa o reevaluar un mismo artículo.',
        decision: 'Separar la protección de concurrencia instantánea (`flock`) del estado histórico de notificación (banderas de ejecución).',
      },
      {
        title: 'Reutilización del modelo de permisos del ERP',
        context: 'Evitar administrar una segunda tabla aislada de usuarios y accesos.',
        decision: 'Sincronizar la autorización del tablero web con los permisos ya definidos en el ERP corporativo.',
      },
    ],
    challenges: [
      'Consolidar reglas heterogéneas de stock mínimo por almacén individual frente a grupos consolidados de productos.',
      'Prevenir saturación de bandejas de entrada mediante control estricto de duplicados en alertas automáticas.',
      'Mantener estabilidad en ejecuciones desatendidas del proceso CLI sin interferir con la operación del ERP.',
    ],
    externalLinks: [
      {
        label: 'Repositorio en GitHub',
        url: 'https://github.com/ManuelRisco/sistema-notificaciones',
        kind: 'github',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 'reconocimiento-emociones',
    slug: 'reconocimiento-emociones',
    order: 3,
    shortTitle: 'Reconocimiento de Emociones (CNN)',
    title: 'Reconocimiento de Emociones Faciales con CNN',
    category: 'Caso de Estudio Académico · Visión por Computadora',
    summary:
      'Solución de visión por computadora y Deep Learning basada en una arquitectura convolucional personalizada denominada EmotionCNN. Permite clasificar siete emociones faciales a partir de imágenes y video en tiempo real.',
    overview:
      'Proyecto académico de visión por computadora desarrollado para explorar la clasificación automática de siete emociones faciales sobre imágenes estáticas y flujos de video en tiempo real. El modelo emplea una red neuronal convolucional personalizada llamada EmotionCNN, entrenada con PyTorch, aceleración GPU mediante CUDA y Automatic Mixed Precision (AMP), orientada al análisis de indicadores de atención y fatiga en aulas universitarias.',
    problem:
      'Evaluar de forma manual indicadores observables de atención y fatiga estudiantil en sesiones de clase resulta complejo y subjetivo; contar con una herramienta experimental de visión por computadora permite estudiar patrones expresivos sin depender de registros manuales continuos.',
    objectives: [
      'Diseñar e implementar una arquitectura convolucional personalizada (EmotionCNN) en PyTorch.',
      'Clasificar siete categorías de emociones faciales a partir de rostros detectados y normalizados con OpenCV.',
      'Acelerar el entrenamiento del modelo haciendo uso de GPU con CUDA y Automatic Mixed Precision (AMP).',
      'Ejecutar inferencia tanto en imágenes individuales como en captura de video en tiempo real.',
    ],
    solution:
      'Se construyó un pipeline completo en Python integrando OpenCV para la detección y preprocesamiento facial y PyTorch junto con CUDA/AMP para el entrenamiento e inferencia de EmotionCNN. El módulo de video procesa fotogramas de forma continua para presentar la clasificación estimada sobre la escena.',
    academicCaseStudyNote:
      'Caso de estudio académico orientado a visión por computadora. La documentación técnica evita extrapolar métricas o resultados no validados experimentalmente.',
    coverImage: '/images/projects/reconocimiento-emociones/portada.webp',
    coverIsPlaceholder: true,
    coverAlt: 'Vista conceptual de EmotionCNN — Reconocimiento de Emociones Faciales',
    primaryTechnologies: [
      { name: 'Python', iconKey: 'python' },
      { name: 'PyTorch', iconKey: 'pytorch' },
      { name: 'CUDA', iconKey: 'cuda' },
      { name: 'OpenCV', iconKey: 'opencv' },
    ],
    allTechnologies: [
      { name: 'Python', iconKey: 'python', role: 'Lenguaje principal del pipeline de entrenamiento e inferencia' },
      { name: 'PyTorch', iconKey: 'pytorch', role: 'Definición, entrenamiento y evaluación de EmotionCNN' },
      { name: 'CUDA', iconKey: 'cuda', role: 'Aceleración paralela en GPU durante entrenamiento y pruebas' },
      { name: 'OpenCV', iconKey: 'opencv', role: 'Captura de video, detección facial y preprocesamiento de imágenes' },
    ],
    features: [
      {
        title: 'Arquitectura EmotionCNN',
        description:
          'Red neuronal convolucional personalizada diseñada para extraer características espaciales de rostros.',
        icon: 'cpu',
      },
      {
        title: 'Clasificación de 7 emociones',
        description:
          'Capa de salida multiclase orientada a distinguir siete categorías de expresión facial.',
        icon: 'layers',
      },
      {
        title: 'Preprocesamiento con OpenCV',
        description:
          'Detección de región facial, recorte, escalado y normalización de fotogramas antes de inferencia.',
        icon: 'eye',
      },
      {
        title: 'Entrenamiento GPU con CUDA',
        description:
          'Aprovechamiento de cómputo en GPU para iterar épocas de entrenamiento de manera eficiente.',
        icon: 'sparkles',
      },
      {
        title: 'Automatic Mixed Precision (AMP)',
        description:
          'Uso de precisión mixta automática en PyTorch para reducir huella de memoria y acelerar cómputo.',
        icon: 'code',
      },
      {
        title: 'Video en tiempo real',
        description:
          'Procesamiento frame a frame desde cámara o archivo de video con superposición de predicción.',
        icon: 'terminal',
      },
    ],
    architectureSummary: [
      'La entrada visual (imagen o flujo de video) es capturada y normalizada mediante OpenCV antes de ingresar al modelo.',
      'El entrenamiento en PyTorch utiliza GPU CUDA con Automatic Mixed Precision (AMP) para generar los pesos entrenados de EmotionCNN.',
      'Durante la inferencia en tiempo real, cada rostro recortado atraviesa los bloques convolucionales de EmotionCNN para emitir la distribución de probabilidad sobre las siete emociones.',
    ],
    architectureDiagram: {
      title: 'Diagrama del flujo de procesamiento — EmotionCNN',
      subtitle: 'Pipeline desde la captura visual en OpenCV hasta el entrenamiento CUDA/AMP y la inferencia sobre 7 emociones.',
      viewBoxWidth: 960,
      viewBoxHeight: 420,
      nodes: [
        {
          id: 'input',
          label: 'Imagen / Video',
          sublabel: 'Entrada visual o cámara',
          kind: 'client',
          x: 115,
          y: 210,
          width: 165,
          height: 64,
        },
        {
          id: 'opencv',
          label: 'OpenCV Preproceso',
          sublabel: 'Detección facial & normalización',
          kind: 'gateway',
          x: 345,
          y: 210,
          width: 185,
          height: 68,
        },
        {
          id: 'cnn',
          label: 'EmotionCNN',
          sublabel: 'Arquitectura CNN · PyTorch',
          kind: 'service',
          x: 605,
          y: 210,
          width: 185,
          height: 74,
        },
        {
          id: 'cuda',
          label: 'GPU CUDA + AMP',
          sublabel: 'Entrenamiento acelerado',
          kind: 'worker',
          x: 605,
          y: 72,
          width: 185,
          height: 62,
        },
        {
          id: 'output',
          label: '7 Emociones',
          sublabel: 'Clasificación e indicadores aula',
          kind: 'database',
          x: 845,
          y: 210,
          width: 170,
          height: 68,
        },
      ],
      edges: [
        { from: 'input', to: 'opencv', label: 'Frames' },
        { from: 'opencv', to: 'cnn', label: 'Tensor facial' },
        { from: 'cuda', to: 'cnn', label: 'Entrenamiento AMP', bidirectional: true },
        { from: 'cnn', to: 'output', label: 'Softmax (7 clases)' },
      ],
      pendingNotes: [
        'Detalles exactos de hiperparámetros por capa y métricas finales de evaluación pendientes de documentación.',
      ],
    },
    modules: [
      {
        name: 'Preprocesamiento OpenCV',
        layer: 'Visión por Computadora',
        description: 'Captura de imagen/frame, localización del rostro, ajuste dimensional y normalización de entrada.',
      },
      {
        name: 'Modelo EmotionCNN',
        layer: 'Deep Learning · PyTorch',
        description: 'Bloques convolucionales y capas clasificadoras para siete emociones faciales.',
      },
      {
        name: 'Pipeline de Entrenamiento AMP',
        layer: 'Cómputo GPU · CUDA',
        description: 'Entrenamiento acelerado con precisión mixta automática (AMP) sobre GPU.',
      },
      {
        name: 'Módulo de Video en Tiempo Real',
        layer: 'Inferencia Aplicada',
        description: 'Lectura continua de cuadros y visualización inmediata de la clase predicha para análisis de aula.',
      },
    ],
    flowDiagrams: [
      {
        id: 'cnn-preprocess-train',
        title: 'Flujo de preprocesamiento y entrenamiento con CUDA y AMP',
        subtitle: 'Preparación de muestras visuales y optimización en GPU.',
        steps: [
          {
            step: '01',
            title: 'Carga y normalización facial',
            actor: 'OpenCV',
            description: 'Se detecta y recorta la región facial para estandarizar resolución, escala y formato de entrada.',
            badge: 'Preprocesamiento',
          },
          {
            step: '02',
            title: 'Propagación con AMP',
            actor: 'PyTorch + CUDA',
            description: 'El autocast de Automatic Mixed Precision ejecuta operaciones convolucionales eficientes en GPU.',
            badge: 'AMP',
          },
          {
            step: '03',
            title: 'Optimización sobre 7 clases',
            actor: 'EmotionCNN',
            description: 'Se calcula la función de pérdida multiclase y se actualizan pesos mediante backpropagation.',
            badge: '7 Emociones',
          },
        ],
      },
      {
        id: 'cnn-realtime-flow',
        title: 'Flujo de procesamiento de video en tiempo real',
        subtitle: 'Inferencia continua orientadas al análisis de atención y fatiga en aula.',
        steps: [
          {
            step: '01',
            title: 'Captura de fotograma',
            actor: 'OpenCV VideoCapture',
            description: 'Lee el frame actual desde la fuente de video o cámara disponible.',
            badge: 'Frame',
          },
          {
            step: '02',
            title: 'Detección y recorte del rostro',
            actor: 'Detector Facial',
            description: 'Ubica la región de interés facial y la prepara como tensor compatible con EmotionCNN.',
            badge: 'ROI',
          },
          {
            step: '03',
            title: 'Inferencia y etiquetado visual',
            actor: 'EmotionCNN (Eval)',
            description: 'Ejecuta inferencia sin gradientes y muestra la emoción estimada sobre el cuadro en pantalla.',
            badge: 'Tiempo real',
          },
        ],
      },
    ],
    deepDiveSections: [
      {
        id: 'intro-cv-cnn',
        title: 'Visión por computadora y arquitectura EmotionCNN',
        badge: 'Caso Académico',
        paragraphs: [
          'En visión por computadora aplicada al análisis facial, la calidad del preprocesamiento determina en gran medida la estabilidad del modelo: aislar el rostro y controlar dimensiones reduce ruido de fondo en escenas reales.',
          'EmotionCNN encapsula capas convolucionales encargadas de extraer patrones locales (ojos, cejas, boca y contorno) y mapearlos hacia una capa final de siete clases emocionales.',
        ],
      },
      {
        id: 'resultados-metricas',
        title: 'Resultados y métricas disponibles',
        badge: 'Pendiente',
        paragraphs: [
          'Este proyecto se presenta estrictamente como un caso de estudio académico en evolución. Para preservar la rigurosidad técnica, no se publican cifras de precisión, F1-score ni tiempos de inferencia sin haber consolidado el reporte oficial de evaluación.',
        ],
        pendingNote:
          'Pendiente de documentación: incorporar matriz de confusión, accuracy de validación y detalles del conjunto de datos una vez consolidados los resultados experimentales.',
      },
    ],
    gallery: [
      {
        id: 'cnn-1',
        title: 'Arquitectura y resumen de EmotionCNN',
        caption: 'Esquema de capas convolucionales y parámetros del modelo en PyTorch.',
        moduleLabel: 'Modelo · PyTorch',
        src: '/images/projects/reconocimiento-emociones/arquitectura-cnn.webp',
        alt: 'Captura pendiente de la arquitectura EmotionCNN',
        isPlaceholder: true,
      },
      {
        id: 'cnn-2',
        title: 'Pipeline de preprocesamiento facial',
        caption: 'Detección de rostro y normalización aplicada mediante OpenCV.',
        moduleLabel: 'Preprocesamiento · OpenCV',
        src: '/images/projects/reconocimiento-emociones/preprocesamiento.webp',
        alt: 'Captura pendiente del preprocesamiento con OpenCV',
        isPlaceholder: true,
      },
      {
        id: 'cnn-3',
        title: 'Curvas de entrenamiento con CUDA y AMP',
        caption: 'Seguimiento de pérdida y evolución por épocas durante entrenamiento en GPU.',
        moduleLabel: 'Entrenamiento · CUDA / AMP',
        src: '/images/projects/reconocimiento-emociones/entrenamiento-amp.webp',
        alt: 'Captura pendiente de entrenamiento con CUDA y AMP',
        isPlaceholder: true,
      },
      {
        id: 'cnn-4',
        title: 'Inferencia en video en tiempo real',
        caption: 'Detección y clasificación de emoción sobre flujo de video.',
        moduleLabel: 'Tiempo real · Aula',
        src: '/images/projects/reconocimiento-emociones/inferencia-video.webp',
        alt: 'Captura pendiente de inferencia en tiempo real',
        isPlaceholder: true,
      },
    ],
    technicalDecisions: [
      {
        title: 'Entrenamiento con Automatic Mixed Precision (AMP)',
        context: 'El entrenamiento iterativo de modelos CNN sobre lotes de imágenes demanda alto ancho de banda y VRAM.',
        decision: 'Activar AMP en PyTorch junto con CUDA para combinar precisión media y simple de forma segura.',
        tradeoff: 'Reduce consumo de memoria y acelera épocas de entrenamiento manteniendo estabilidad numérica mediante escalado de gradientes.',
      },
      {
        title: 'Preprocesamiento unificado entre entrenamiento e inferencia',
        context: 'Diferencias entre el recorte de entrenamiento y la cámara en vivo degradan las predicciones.',
        decision: 'Estandarizar las transformaciones de OpenCV compartidas para imágenes estáticas y cuadros de video.',
      },
    ],
    challenges: [
      'Variabilidad de iluminación, ángulos de rostro y oclusiones parciales propias de un aula universitaria.',
      'Equilibrar la velocidad de inferencia cuadro por cuadro en OpenCV con la capacidad de cómputo disponible.',
      'Evitar sobreajuste al entrenar una arquitectura convolucional personalizada sobre siete clases emocionales.',
    ],
    externalLinks: [
      {
        label: 'Repositorio pendiente de publicación',
        url: '#',
        kind: 'github',
        isPlaceholder: true,
      },
    ],
  },
  {
    id: 'sistema-documental',
    slug: 'sistema-documental',
    order: 4,
    shortTitle: 'Sistema de Gestión Documental',
    title: 'Sistema de Gestión Documental',
    category: 'Gestión Documental y Procesamiento Automatizado',
    summary:
      'Aplicación web para el registro, clasificación, versionado inmutable y búsqueda de documentos internos.',
    overview:
      'Sistema empresarial web orientado a centralizar el ciclo de vida de documentos internos: carga segura, detección automática de archivos duplicados mediante hash SHA-256, versionado inmutable, extracción de texto con Apache Tika y PDFBox, OCR asíncrono en español con Tesseract/Tess4J y búsqueda rápida mediante índices FULLTEXT en MariaDB.',
    problem:
      'Las organizaciones que almacenan documentos en carpetas compartidas sufren pérdida de trazabilidad por sobrescritura, archivos duplicados con distintos nombres, imposibilidad de buscar dentro de PDFs escaneados y falta de control granular por departamento o nivel de confidencialidad.',
    objectives: [
      'Garantizar versionado inmutable de cada documento y trazabilidad completa mediante auditoría.',
      'Detectar duplicados exactos desde la ingesta calculando huellas criptográficas SHA-256.',
      'Extraer contenido textual tanto de documentos nativos como de documentos escaneados en español mediante OCR asíncrono.',
      'Habilitar búsqueda sobre contenido indexado utilizando índices FULLTEXT en MariaDB.',
      'Proteger la plataforma con control de acceso por roles, departamentos, confidencialidad y protección CSRF.',
    ],
    solution:
      'Se desarrolló un frontend en Angular 21 con Angular Material y pruebas en Vitest conectado a un backend en Java 25 con Spring Boot 4 y Spring Security sobre MariaDB. El procesamiento documental combina Apache Tika y PDFBox para extracción directa y Tess4J/Tesseract OCR ejecutado de forma asíncrona para documentos digitalizados.',
    coverImage: '/images/projects/sistema-documental/portada.webp',
    coverIsPlaceholder: true,
    coverAlt: 'Vista principal del Sistema de Gestión Documental',
    primaryTechnologies: [
      { name: 'Java 25', iconKey: 'java' },
      { name: 'Spring Boot 4', iconKey: 'spring-boot' },
      { name: 'Angular 21', iconKey: 'angular' },
      { name: 'MariaDB', iconKey: 'mariadb' },
      { name: 'Tesseract OCR', iconKey: 'tesseract' },
    ],
    allTechnologies: [
      { name: 'Java 25', iconKey: 'java', role: 'Plataforma backend y concurrencia del pipeline' },
      { name: 'Spring Boot 4', iconKey: 'spring-boot', role: 'API REST, ejecución asíncrona y orquestación' },
      { name: 'Spring Security', iconKey: 'spring-security', role: 'RBAC, departamentos, confidencialidad y CSRF' },
      { name: 'Angular 21', iconKey: 'angular', role: 'Interfaz web de gestión y búsqueda documental' },
      { name: 'Angular Material', iconKey: 'angular-material', role: 'Componentes UI accesibles para formularios y tablas' },
      { name: 'MariaDB', iconKey: 'mariadb', role: 'Metadatos, versionado, auditoría e índices FULLTEXT' },
      { name: 'Tesseract OCR', iconKey: 'tesseract', role: 'Motor OCR en español invocado mediante Tess4J' },
      { name: 'PDFBox', iconKey: 'pdfbox', role: 'Lectura y renderizado de páginas PDF para texto o OCR' },
      { name: 'Apache Tika', iconKey: 'apache-tika', role: 'Detección de tipo MIME y extracción de texto en múltiples formatos' },
      { name: 'Vitest', iconKey: 'vitest', role: 'Pruebas unitarias rápidas en el frontend Angular' },
    ],
    features: [
      {
        title: 'Registro y clasificación',
        description:
          'Alta estructurada de documentos con metadatos, departamento propietario y nivel de confidencialidad.',
        icon: 'folder-code',
      },
      {
        title: 'Versionado inmutable',
        description:
          'Cada actualización genera una nueva versión preservando intactas las versiones anteriores.',
        icon: 'layers',
      },
      {
        title: 'Detección de duplicados SHA-256',
        description:
          'Cálculo de hash SHA-256 para identificar archivos idénticos antes de almacenar redundancias.',
        icon: 'shield',
      },
      {
        title: 'Extracción con Tika y PDFBox',
        description:
          'Identificación de formato y lectura directa de texto embebido en archivos corporativos y PDFs.',
        icon: 'file-text',
      },
      {
        title: 'OCR asíncrono en español',
        description:
          'Procesamiento en segundo plano con Tess4J y Tesseract OCR para digitalizar PDFs e imágenes escaneadas.',
        icon: 'cpu',
      },
      {
        title: 'Búsqueda FULLTEXT',
        description:
          'Consultas por palabras clave sobre contenido extraído e indexado directamente en MariaDB.',
        icon: 'search',
      },
      {
        title: 'Seguridad granular y CSRF',
        description:
          'Control de acceso por roles, departamento y confidencialidad junto con protección CSRF en Spring Security.',
        icon: 'lock',
      },
      {
        title: 'Módulo de auditoría',
        description:
          'Registro trazable de acciones sobre documentos, versiones, descargas y cambios administrativos.',
        icon: 'eye',
      },
    ],
    architectureSummary: [
      'El cliente web en Angular 21 + Angular Material interactúa con el backend Spring Boot 4 protegido por Spring Security (sesión/CSRF, roles, departamento y confidencialidad).',
      'Al registrar un archivo, el backend calcula su firma SHA-256, guarda la versión inmutable, registra la traza de auditoría y dispara el pipeline de extracción documental.',
      'Apache Tika y PDFBox procesan formatos con texto embebido; si se requiere OCR, un trabajador asíncrono ejecuta Tess4J / Tesseract en español y actualiza el contenido indexado en MariaDB FULLTEXT.',
    ],
    architectureDiagram: {
      title: 'Arquitectura general — Sistema de Gestión Documental',
      subtitle: 'Capas de presentación Angular 21, Spring Security, motor de extracción Tika/PDFBox/Tesseract y persistencia FULLTEXT en MariaDB.',
      viewBoxWidth: 960,
      viewBoxHeight: 450,
      nodes: [
        {
          id: 'fe',
          label: 'Angular 21',
          sublabel: 'Angular Material · Vitest',
          kind: 'client',
          x: 115,
          y: 225,
          width: 170,
          height: 68,
        },
        {
          id: 'sec',
          label: 'Spring Security',
          sublabel: 'Roles, Depto, Confid. & CSRF',
          kind: 'gateway',
          x: 345,
          y: 225,
          width: 190,
          height: 70,
        },
        {
          id: 'core',
          label: 'Spring Boot 4 (Java 25)',
          sublabel: 'SHA-256 · Versionado · Auditoría',
          kind: 'service',
          x: 600,
          y: 225,
          width: 205,
          height: 76,
        },
        {
          id: 'tika',
          label: 'Tika & PDFBox',
          sublabel: 'MIME y texto directo',
          kind: 'worker',
          x: 600,
          y: 78,
          width: 185,
          height: 62,
        },
        {
          id: 'ocr',
          label: 'OCR Asíncrono (ES)',
          sublabel: 'Tess4J + Tesseract OCR',
          kind: 'worker',
          x: 850,
          y: 78,
          width: 180,
          height: 64,
        },
        {
          id: 'db',
          label: 'MariaDB',
          sublabel: 'Metadatos, Auditoría & FULLTEXT',
          kind: 'database',
          x: 845,
          y: 350,
          width: 190,
          height: 72,
        },
      ],
      edges: [
        { from: 'fe', to: 'sec', label: 'HTTPS / CSRF' },
        { from: 'sec', to: 'core', label: 'Autorizado' },
        { from: 'core', to: 'tika', label: 'Extracción' },
        { from: 'tika', to: 'ocr', label: 'Si escaneado' },
        { from: 'ocr', to: 'db', label: 'Texto OCR' },
        { from: 'core', to: 'db', label: 'Versiones & FULLTEXT', bidirectional: true },
      ],
    },
    modules: [
      {
        name: 'Seguridad y Control de Acceso',
        layer: 'Backend · Spring Security',
        description: 'Validación de CSRF, roles de usuario, pertenencia a departamento y nivel de confidencialidad.',
      },
      {
        name: 'Ingesta, SHA-256 y Versionado',
        layer: 'Dominio Documental',
        description: 'Verificación de duplicados por hash SHA-256 y creación de versiones inmutables.',
      },
      {
        name: 'Pipeline Tika, PDFBox y Tesseract',
        layer: 'Procesamiento Asíncrono',
        description: 'Extracción directa de texto y cola asíncrona de OCR en español para imágenes o PDFs rasterizados.',
      },
      {
        name: 'Búsqueda FULLTEXT y Auditoría',
        layer: 'Persistencia · MariaDB',
        description: 'Indexación textual rápida y bitácora inmutable de eventos del sistema.',
      },
    ],
    flowDiagrams: [
      {
        id: 'doc-register-flow',
        title: 'Flujo de registro documental y detección de duplicados',
        subtitle: 'Validación de seguridad, cálculo SHA-256, versionado inmutable y registro de auditoría.',
        steps: [
          {
            step: '01',
            title: 'Carga autenticada y CSRF',
            actor: 'Angular 21 + Security',
            description: 'El usuario sube el archivo con su clasificación, departamento y nivel de confidencialidad bajo protección CSRF.',
            badge: 'Seguridad',
          },
          {
            step: '02',
            title: 'Cálculo de huella SHA-256',
            actor: 'Servicio Ingesta',
            description: 'Se calcula el digest SHA-256 del binario y se consulta MariaDB para detectar si el contenido ya existe.',
            badge: 'SHA-256',
          },
          {
            step: '03',
            title: 'Creación de versión inmutable',
            actor: 'Repositorio Documental',
            description: 'Si corresponde a un documento nuevo o actualización, persiste la nueva versión sin alterar el historial previo.',
            badge: 'Versionado',
          },
          {
            step: '04',
            title: 'Auditoría y encolado',
            actor: 'Auditoría + Async',
            description: 'Registra el evento en el módulo de auditoría y dispara el pipeline de extracción de texto en segundo plano.',
            badge: 'Auditoría',
          },
        ],
      },
      {
        id: 'doc-ocr-flow',
        title: 'Pipeline de extracción de texto, OCR asíncrono e indexación FULLTEXT',
        subtitle: 'Cómo colaboran Apache Tika, PDFBox, Tess4J/Tesseract y MariaDB.',
        steps: [
          {
            step: '01',
            title: 'Detección y extracción inicial',
            actor: 'Apache Tika / PDFBox',
            description: 'Tika identifica el formato real del archivo; en PDFs, PDFBox intenta extraer primero el texto embebido.',
            badge: 'Tika + PDFBox',
          },
          {
            step: '02',
            title: 'Evaluación de necesidad OCR',
            actor: 'Orquestador Async',
            description: 'Cuando el documento es una imagen o un PDF sin capa de texto suficiente, PDFBox renderiza las páginas para OCR.',
            badge: 'Asíncrono',
          },
          {
            step: '03',
            title: 'Reconocimiento óptico en español',
            actor: 'Tess4J + Tesseract',
            description: 'Ejecuta OCR configurado en idioma español (`spa`) de manera asíncrona para no bloquear la respuesta HTTP.',
            badge: 'OCR Español',
          },
          {
            step: '04',
            title: 'Indexación FULLTEXT en MariaDB',
            actor: 'Motor de Búsqueda',
            description: 'Almacena el texto normalizado junto a los metadatos para habilitar búsquedas rápidas mediante índices FULLTEXT.',
            badge: 'FULLTEXT',
          },
        ],
      },
    ],
    deepDiveSections: [
      {
        id: 'tika-tesseract-fulltext',
        title: 'Tesseract OCR, Apache Tika y búsqueda mediante FULLTEXT',
        badge: 'Procesamiento Documental',
        paragraphs: [
          'Combinar Apache Tika, PDFBox y Tess4J permite tratar de forma uniforme documentos ofimáticos, PDFs digitales y documentos escaneados: se evita ejecutar OCR costoso cuando el texto ya existe en el archivo, reservando Tesseract para páginas sin texto extraíble.',
          'Al persistir el texto resultante en columnas con índice FULLTEXT en MariaDB, los usuarios filtran tanto por metadatos (departamento, confidencialidad) como por contenido interno del documento sin desplegar un motor de búsqueda externo adicional.',
        ],
      },
      {
        id: 'seguridad-versionado-auditoria',
        title: 'Seguridad por confidencialidad, versionado inmutable y auditoría',
        badge: 'Seguridad & Gobernanza',
        paragraphs: [
          'El acceso a cada documento se evalúa combinando tres ejes en Spring Security: rol del usuario, departamento asignado y nivel de confidencialidad del registro, complementado con protección CSRF para las operaciones mutables desde el navegador.',
          'El versionado inmutable impide sobrescribir documentos históricos y trabaja junto al módulo de auditoría para conservar trazabilidad completa de quién registró, consultó o actualizó cada versión.',
        ],
      },
    ],
    gallery: [
      {
        id: 'doc-1',
        title: 'Bandeja y buscador FULLTEXT de documentos',
        caption: 'Búsqueda combinada por contenido interno, departamento y nivel de confidencialidad.',
        moduleLabel: 'Frontend · Angular Material',
        src: '/images/projects/sistema-documental/buscador.webp',
        alt: 'Captura pendiente del buscador FULLTEXT del Sistema de Gestión Documental',
        isPlaceholder: true,
      },
      {
        id: 'doc-2',
        title: 'Registro documental y validación SHA-256',
        caption: 'Formulario de carga con clasificación y detección preventiva de archivos duplicados.',
        moduleLabel: 'Ingesta · SHA-256',
        src: '/images/projects/sistema-documental/registro-sha256.webp',
        alt: 'Captura pendiente del registro documental con validación SHA-256',
        isPlaceholder: true,
      },
      {
        id: 'doc-3',
        title: 'Historial de versiones inmutables y texto OCR',
        caption: 'Consulta de versiones históricas junto con el texto extraído por Tika/Tesseract.',
        moduleLabel: 'Versionado & OCR',
        src: '/images/projects/sistema-documental/versionado-ocr.webp',
        alt: 'Captura pendiente del historial de versiones y resultado OCR',
        isPlaceholder: true,
      },
      {
        id: 'doc-4',
        title: 'Panel de auditoría y control de accesos',
        caption: 'Registro de eventos del sistema y matriz de roles/departamentos.',
        moduleLabel: 'Auditoría & Seguridad',
        src: '/images/projects/sistema-documental/auditoria.webp',
        alt: 'Captura pendiente del módulo de auditoría',
        isPlaceholder: true,
      },
    ],
    technicalDecisions: [
      {
        title: 'OCR en segundo plano con Tess4J en lugar de ejecución síncrona',
        context: 'El reconocimiento óptico sobre PDFs multipágina toma varios segundos por documento.',
        decision: 'Desacoplar la respuesta HTTP de carga de la ejecución del OCR en español, actualizando el índice al completar.',
        tradeoff: 'El texto escaneado tarda unos instantes en quedar buscable, pero la interfaz responde de inmediato.',
      },
      {
        title: 'Índices FULLTEXT nativos de MariaDB',
        context: 'Se necesitaba búsqueda textual eficiente manteniendo una arquitectura de despliegue sencilla.',
        decision: 'Aprovechar índices FULLTEXT directamente en MariaDB junto a filtros relacionales de departamento y confidencialidad.',
        tradeoff: 'Evita operar un clúster separado de búsqueda mientras facilita consultas de seguridad en la misma base relacional.',
      },
      {
        title: 'Deduplicación criptográfica mediante SHA-256',
        context: 'Un mismo documento suele subirse repetidas veces con nombres de archivo distintos.',
        decision: 'Indexar la firma SHA-256 del contenido binario para detectar duplicados exactos desde la ingesta.',
      },
    ],
    challenges: [
      'Orquestar de forma confiable la transición entre extracción directa (Tika/PDFBox) y renderizado para OCR (Tesseract) en PDFs mixtos.',
      'Garantizar que las consultas FULLTEXT respeten siempre las restricciones de rol, departamento y confidencialidad.',
      'Diseñar un modelo de versionado inmutable que mantenga integridad referencial con archivos binarios y auditoría.',
    ],
    externalLinks: [
      {
        label: 'Repositorio en GitHub',
        url: 'https://github.com/ManuelRisco/sistema-gestion-documental',
        kind: 'github',
        isPlaceholder: false,
      },
    ],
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
