import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-palette-item',
  imports: [],
  templateUrl: './palette-item.html',
  styleUrl: './palette-item.css',
})
export class PaletteItemComponent {
  @Input() hex: string = '#3B1F2B';

  copied: boolean = false;

  copyToClipboard() {
    navigator.clipboard.writeText(this.hex).then(() => {
      this.copied = true;

      setTimeout(() => {
        this.copied = false;
      }, 1500);
    });
  }
}
