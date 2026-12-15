import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, RouterLinkWithHref],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'aeroclubannonay-pilotes';
}
