import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ConvertStringLabelToFontawesomeIconPipe } from '../../../../core/pipes/convertStringLabelToFontawesomeIcon/convert-string-label-to-fontawesome-icon.pipe';
import { GsapSplitTextFadeInScrollTriggerDirective } from '../../../../shared/directives/gsap-split-text-fade-in-scroll-trigger/gsap-split-text-fade-in-scroll-trigger.directive';
import { GsapBlockFadeInScrollTriggerDirective } from '../../../../shared/directives/gsap-block-fade-in-scroll-trigger/gsap-block-fade-in-scroll-trigger.directive';

@Component({
  selector: 'app-home-about-us',
  templateUrl: './home-about-us.component.html',
  styleUrl: './home-about-us.component.scss',
  imports: [
    NgOptimizedImage,
    RouterLink,
    FontAwesomeModule,
    ConvertStringLabelToFontawesomeIconPipe,
    GsapSplitTextFadeInScrollTriggerDirective,
    GsapBlockFadeInScrollTriggerDirective
  ]
})
export class HomeAboutUsComponent {

}
