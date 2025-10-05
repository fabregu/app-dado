import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  dado1 = '../assets/img/1.png';
  dado2 = '../assets/img/2.png';
  numero1: number = 0;
  numero2: number = 0;
  title = 'app-dados';

  tirarDados(): void {
    // Mostrar gif de dados girando
    this.dado1 = '../assets/img/girando.gif';
    this.dado2 = '../assets/img/girando.gif';
    // Reproducir sonido
    const audio = new Audio('../assets/img/dice-roll.mp3');
    audio.play();
    setTimeout(() => {
      this.numero1 = Math.floor(Math.random() * 5) + 1;
      this.numero2 = Math.floor(Math.random() * 5) + 1;
      this.dado1 = '../assets/img/' + this.numero1 + '.png';
      this.dado2 = '../assets/img/' + this.numero2 + '.png';
      audio.pause();
      audio.currentTime = 0;
    }, 3000);
  }
}
