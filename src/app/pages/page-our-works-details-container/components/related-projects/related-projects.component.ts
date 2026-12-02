import { Component, computed, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../../../core/services/project/project.service';
import { ProjectCardComponent } from '../../../../shared/components/project-card/project-card.component';
import { GsapSplitTextFadeInScrollTriggerDirective } from '../../../../shared/directives/gsap-split-text-fade-in-scroll-trigger/gsap-split-text-fade-in-scroll-trigger.directive';

@Component({
  selector: 'app-related-projects',
  standalone: true,
  imports: [
    CommonModule,
    ProjectCardComponent,
    GsapSplitTextFadeInScrollTriggerDirective
  ],
  templateUrl: './related-projects.component.html',
  styleUrl: './related-projects.component.scss'
})
export class RelatedProjectsComponent {
  private projectService = inject(ProjectService);

  currentSlug = input.required<string>();

  readonly allProjects = this.projectService.getProjectsSummary();

  readonly relatedProjects = computed(() => {
    const slug = this.currentSlug();
    const list = this.allProjects();
    return list.filter(p => p.slug !== slug);
  });
}
