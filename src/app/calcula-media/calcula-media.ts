import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calcula-media',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calcula-media.html',
  styleUrl: './calcula-media.scss',
})
export class CalculaMedia {

  mediaParcial: number = 0;
  mediaFinal: number = 0;
  situacao: string = '';

  calcularMediaParcial(
    b1: number,
    b2: number,
    b3: number,
    b4: number
  ) {

    this.mediaParcial =
      (b1 * 2 + b2 * 2 + b3 * 3 + b4 * 3) / 10;

    if (this.mediaParcial >= 60) {
      this.situacao = 'Aprovado';
    } else {
      this.situacao = 'Prova Final';
    }
  }

  calcularMediaFinal(notaFinal: number) {

    this.mediaFinal =
      (this.mediaParcial + notaFinal) / 2;

    if (this.mediaFinal >= 60) {
      this.situacao = 'Aprovado';
    } else {
      this.situacao = 'Reprovado';
    }
  }
}