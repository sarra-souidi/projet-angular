import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {

  list: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Nouveautés d Angular 21',
      date: new Date('2027-11-15'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 25,
      picture: 'https://picsum.photos/seed/angular/600/400',
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signals',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      maxParticipants: 20,
      nbParticipants: 14,
      picture: 'https://picsum.photos/seed/signals/600/400',
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Développement web moderne',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      maxParticipants: 30,
      nbParticipants: 30,
      picture: 'https://picsum.photos/seed/webconf/600/400',
    },
    {
      id: 4,
      title: 'Data Science Day',
      description: 'IA et Machine Learning',
      date: new Date('2027-12-05'),
      place: 'Monastir',
      maxParticipants: 40,
      nbParticipants: 12,
      picture: 'https://picsum.photos/seed/datascience/600/400',
    },
  ];

  getConferences(): Conference[] {
    return this.list;
  }

  participate(conf: Conference): void {
    if (conf.nbParticipants < conf.maxParticipants) {
      conf.nbParticipants++;
    }
  }
}