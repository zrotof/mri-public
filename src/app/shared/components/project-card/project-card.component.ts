import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Project, ProjectSummary } from '../../../core/models/project';
import { WorkTypeComponent } from '../work-type/work-type.component';
import { ConvertStringLabelToFontawesomeIconPipe } from '../../../core/pipes/convertStringLabelToFontawesomeIcon/convert-string-label-to-fontawesome-icon.pipe';

@Component({
  selector: 'app-project-card',
  standalone: true,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    CommonModule,
    NgOptimizedImage,
    RouterLink,
    WorkTypeComponent,
    FontAwesomeModule,
    ConvertStringLabelToFontawesomeIconPipe
  ]
})
export class ProjectCardComponent {
  project = input.required<Project | ProjectSummary>();

  readonly coverImageUrl = computed<string>(() => {
    const p = this.project();
    return p.featuredImages?.[0]?.src || '';
  });
}
