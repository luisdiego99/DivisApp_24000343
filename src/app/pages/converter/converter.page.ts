import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
  templateUrl: './converter.page.html',
  styleUrls: ['./converter.page.scss'],
})
export class ConverterPage {
  usdAmount: number | null = null;
  gtqAmount: number | null = null;

  private readonly rate = 8; // 1 USD = Q8

  convert() {
    if (this.usdAmount !== null) {
      this.gtqAmount = this.usdAmount * this.rate;
    }
  }
}
