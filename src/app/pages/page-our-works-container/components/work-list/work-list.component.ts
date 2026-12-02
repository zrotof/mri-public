import { Component, input, ViewEncapsulation } from '@angular/core';
import { Project, ProjectSummary } from '../../../../core/models/project';
import { ProjectCardComponent } from '../../../../shared/components/project-card/project-card.component';

@Component({
  selector: 'app-work-list',
  templateUrl: './work-list.component.html',
  styleUrl: './work-list.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    ProjectCardComponent
  ]
})

export class WorkListComponent {
  projects = input.required<(Project | ProjectSummary)[]>();
}
