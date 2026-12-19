import { ChangeDetectionStrategy, Component } from '@angular/core';

interface SkillGroup {
  title: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly groups: SkillGroup[] = [
    {
      title: 'Lenguajes',
      items: ['JavaScript', 'TypeScript', 'PHP', 'Java'],
    },
    {
      title: 'Frontend',
      items: ['HTML', 'CSS', 'Angular', 'Responsive design'],
    },
    {
      title: 'Backend',
      items: ['Laravel', 'CodeIgniter', 'Node.js · Express', 'APIs REST'],
    },
    {
      title: 'Bases de datos',
      items: ['MySQL', 'MongoDB'],
    },
    {
      title: 'Móvil',
      items: ['Apps nativas Android'],
    },
    {
      title: 'Herramientas',
      items: ['Git', 'Scrum', 'Arquitectura de software', 'Pruebas automatizadas'],
    },
  ];

  protected readonly softSkills = [
    'Resolución de problemas lógicos',
    'Aprendizaje rápido',
    'Trabajo en equipo',
    'Atención al detalle',
    'Adaptabilidad tecnológica',
    'Comunicación asertiva',
  ];
}
