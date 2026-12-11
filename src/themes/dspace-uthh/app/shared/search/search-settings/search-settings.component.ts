import { NgIf, NgFor } from '@angular/common';
import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PageSizeSelectorComponent } from 'src/app/shared/page-size-selector/page-size-selector.component';
import { SearchSettingsComponent as BaseComponent } from 'src/app/shared/search/search-settings/search-settings.component';
import { SidebarDropdownComponent } from 'src/app/shared/sidebar/sidebar-dropdown.component';


@Component({
  selector: 'ds-themed-search-settings',
  standalone: true,
  imports: [NgIf, SidebarDropdownComponent, NgFor, FormsModule, PageSizeSelectorComponent, TranslateModule],
  templateUrl: './search-settings.component.html',
  styleUrl: './search-settings.component.scss'
})
export class SearchSettingsComponent extends BaseComponent {

  showInHeader = input<boolean>(false);

}
