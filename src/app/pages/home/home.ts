import { Component, OnInit } from '@angular/core';
import { Profile } from '../../components/profile/profile';
import { FriendsList } from '../../components/friends-list/friends-list';
import { Notifications } from '../../components/notifications/notifications';
import { ConferenceList } from '../../components/conference-list/conference-list';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Profile, FriendsList, Notifications, ConferenceList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  list: Conference[] = [];

  constructor(private confService: ConferenceService) {}

  ngOnInit(): void {
    this.list = this.confService.getConferences();
  }
}