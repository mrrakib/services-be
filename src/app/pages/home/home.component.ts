import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ServiceCardComponent } from '../../shared/service-card/service-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ServiceCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  services = [
    {
      title: 'QR Generator',
      icon: 'fas fa-qrcode',
      desc: 'Generate QR instantly',
      route: '/qr',
    },
    {
      title: 'Digital Card',
      icon: 'fas fa-id-card',
      desc: 'Create visiting cards',
      route: '/card',
    },
    {
      title: 'Invoice Maker',
      icon: 'fas fa-file-invoice',
      desc: 'Create invoices',
      route: '/invoice',
    },
  ];
}
