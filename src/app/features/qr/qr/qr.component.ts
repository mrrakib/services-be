import { Component } from '@angular/core';
import { QrService } from '../qr.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-qr',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './qr.component.html',
  styleUrl: './qr.component.css',
})
export class QrComponent {
  text = '';
  qrImage: string | null = null;
  loading = false;

  constructor(private qrService: QrService) {}

  generate() {
    if (!this.text) return;

    this.loading = true;

    this.qrService.generateQr(this.text).subscribe((res) => {
      this.qrImage = 'data:image/png;base64,' + res.image_data;
      this.loading = false;
    });
  }

  download() {
    const a = document.createElement('a');
    a.href = this.qrImage!;
    a.download = 'qr.png';
    a.click();
  }
}
