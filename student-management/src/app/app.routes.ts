import { Routes } from '@angular/router';

import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentAddComponent } from './components/student-add/student-add.component';
import { StudentViewComponent } from './components/student-view/student-view.component';
import { StudentEditComponent } from './components/student-edit/student-edit.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'students',
    pathMatch: 'full',
  },

  {
    path: 'students',
    component: StudentListComponent,
  },

  {
    path: 'students/add',
    component: StudentAddComponent,
  },

  {
    path: 'students/view/:id',
    component: StudentViewComponent,
  },

  {
    path: 'students/edit/:id',
    component: StudentEditComponent,
  },

  {
    path: '**',
    redirectTo: 'students',
  },
];
