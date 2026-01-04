// realtime.component.ts
import { Component, OnInit } from '@angular/core';
import { WebsocketService } from '../../services/websocket.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-realtime',
  imports: [FormsModule, CommonModule],
  template: `
    <h2>WebSocket Demo</h2>
    <input [(ngModel)]="message" placeholder="Type a message" />
    <button (click)="send()">Send</button>
    <ul>
      <li *ngFor="let msg of messages">{{ msg }}</li>
    </ul>
  `
})
export class RealtimeComponent implements OnInit {
  message = '';
  messages: string[] = [];

  constructor(private wsService: WebsocketService) {}

  private getUserEmail(): string {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed?.email) return parsed.email;
      } catch {
        // fall through to token parsing
      }
    }

    const token = localStorage.getItem('token');
    if (token) {
      const parts = token.split('.');
      if (parts.length === 3) {
        try {
          const payload = JSON.parse(atob(parts[1]));
          if (payload?.email) return payload.email;
        } catch {
          // ignore parse errors
        }
      }
    }

    return 'Anonymous';
  }

  ngOnInit() {
    this.wsService.connect().subscribe({
      next: (msg: any) => {
          if (msg) {
            const clean = msg.replace(/^"|"$/g, '');
            this.messages.push(clean);
          } else {
            this.messages.push(msg);
          }
      },
      error: (err) => console.error(err),
      complete: () => console.log('Connection closed'),
    });
  }

  send() {
    const payload = `${this.getUserEmail()}: ${this.message}`;
    this.wsService.sendMessage(payload);
    this.message = '';
  }
}
