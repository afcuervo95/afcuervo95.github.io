import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Project {
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  tech: string[];
  repo: string;
  featured?: boolean;
}

@Component({
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly projects: Project[] = [
    {
      name: 'TURIPAT',
      tagline: 'Turismo patrimonial inteligente',
      description:
        'PWA que convierte el recorrido improvisado del turista en una ruta hecha a su medida — y que también le sirve al comercio local. Proyecto académico universitario desarrollado en equipo en Pereira, Risaralda.',
      bullets: [
        'Rutas inteligentes según tiempo, intereses y cercanía',
        'Perfil del comerciante: negocio, promociones y fotografías',
        'Canje de cupones en caja con escaneo QR y validación por código',
        'Roles de visitante, comerciante y administrador',
      ],
      tech: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'REST API', 'PWA'],
      repo: 'https://github.com/afcuervo95/TURIPAT',
      featured: true,
    },
    {
      name: 'Portafolio personal',
      tagline: 'Este sitio',
      description:
        'Landing page responsive construida con Angular para mostrar mis proyectos y mi perfil profesional. Diseño propio, animaciones ligeras y despliegue estático.',
      bullets: [
        'Componentes standalone y detección de cambios OnPush',
        'Diseño responsive con SCSS y sistema de diseño propio',
        'Despliegue en GitHub Pages',
      ],
      tech: ['Angular', 'SCSS', 'TypeScript'],
      repo: 'https://github.com/afcuervo95',
    },
    {
      name: 'CashTrackr',
      tagline: 'Control de gastos personales · En desarrollo',
      description:
        'Aplicación web para registrar y controlar gastos personales y presupuesto: seguimiento de ingresos y egresos con reportes claros. Proyecto personal que estoy construyendo con Laravel.',
      bullets: [
        'Registro de presupuestos y gastos por categoría',
        'Autenticación de usuarios y panel personal',
        'Reportes y resúmenes de gastos',
      ],
      tech: ['PHP', 'Laravel', 'MySQL', 'Vite'],
      repo: 'https://github.com/afcuervo95/CashTrackr',
    },
  ];
}
