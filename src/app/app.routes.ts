import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ConferenceList } from './components/conference-list/conference-list';
import { Profile } from './components/profile/profile';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './components/notifications/notifications';
import { NotFound } from './pages/not-found/not-found';
import { DetailConference } from './pages/detail-conference/detail-conference';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'profil', component: Profile },
  { path: 'list', component: ConferenceList },
  { path: 'conference/:id', component: DetailConference },
  { path: 'amis', component: FriendsList },
  { path: 'notifications', component: Notifications },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: NotFound },
];