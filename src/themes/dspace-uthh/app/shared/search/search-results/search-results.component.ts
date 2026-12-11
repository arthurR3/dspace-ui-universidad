import { AsyncPipe, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { ErrorComponent } from 'src/app/shared/error/error.component';
import { ObjectCollectionComponent } from 'src/app/shared/object-collection/object-collection.component';
import { SearchExportCsvComponent } from 'src/app/shared/search/search-export-csv/search-export-csv.component';
import { SearchResultsSkeletonComponent } from 'src/app/shared/search/search-results/search-results-skeleton/search-results-skeleton.component';
import { SearchResultsComponent as BaseComponent } from 'src/app/shared/search/search-results/search-results.component';

import { SearchSettingsComponent } from '../search-settings/search-settings.component';
import { SortOptions } from 'src/app/core/cache/models/sort-options.model';
import { PaginatedSearchOptions } from 'src/app/shared/search/models/paginated-search-options.model';
@Component({
  selector: 'ds-themed-search-results',
  standalone: true,
  imports: [
    AsyncPipe,
    ErrorComponent,
    NgIf,
    NgxSkeletonLoaderModule,
    ObjectCollectionComponent,
    RouterLink,
    SearchExportCsvComponent,
    SearchResultsSkeletonComponent,
    TranslateModule,
    SearchSettingsComponent
  ],
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss'
})
export class SearchResultsComponent extends BaseComponent {

  /**
   * True when the search component should show results on the current page
   */
  @Input() inPlaceSearch = true;

  @Input() searchOptions: PaginatedSearchOptions;

  /**
   * All sort options that are shown in the settings
   */
  @Input() sortOptionsList: SortOptions[];
  /**
   * The current sort option used
   */
  @Input() currentSortOption: SortOptions;

  onConsole() {
      console.log('SearchResultsComponent: ', this.sortOptionsList, this.currentSortOption);

  }
  
}
