import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, UpperCasePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, NgClass, RouterLink],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList implements OnInit {
  title: string = 'Liste des conférences à venir';
  searchTitle: string = '';
  list: Conference[] = [];

  constructor(private conferenceService: ConferenceService) {}

  ngOnInit(): void {
    this.list = this.conferenceService.getConferences();
  }

  participate(conf: Conference): void {
    this.conferenceService.participate(conf);
  }
}