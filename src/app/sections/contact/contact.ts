import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ContactLink {
  icon: string;
  label: string;
  value: string;
  href: string;
}

@Component({
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly links: ContactLink[] = [
    {
      icon: '@',
      label: 'Correo',
      value: 'cuervoandres95@gmail.com',
      href: 'mailto:cuervoandres95@gmail.com',
    },
    {
      icon: 'in',
      label: 'LinkedIn',
      value: 'andres-cuervo-76052237a',
      href: 'https://www.linkedin.com/in/andres-cuervo-76052237a',
    },
    {
      icon: 'GH',
      label: 'GitHub',
      value: 'afcuervo95',
      href: 'https://github.com/afcuervo95',
    },
    {
      icon: 'TEL',
      label: 'Celular',
      value: '321 827 1281',
      href: 'tel:+573218271281',
    },
    {
      icon: 'GPS',
      label: 'Ubicación',
      value: 'Pereira, Risaralda · Colombia',
      href: 'https://maps.google.com/?q=Pereira,Risaralda',
    },
  ];
}
