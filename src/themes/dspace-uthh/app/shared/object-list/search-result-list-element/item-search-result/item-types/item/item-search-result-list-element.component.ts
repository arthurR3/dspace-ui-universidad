import { AsyncPipe, NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ViewMode } from 'src/app/core/shared/view-mode.model';
import { ThemedBadgesComponent } from 'src/app/shared/object-collection/shared/badges/themed-badges.component';
import { ItemSearchResult } from 'src/app/shared/object-collection/shared/item-search-result.model';
import { listableObjectComponent } from 'src/app/shared/object-collection/shared/listable-object/listable-object.decorator';
import { ItemSearchResultListElementComponent as BaseComponent } from 'src/app/shared/object-list/search-result-list-element/item-search-result/item-types/item/item-search-result-list-element.component';
import { TruncatablePartComponent } from 'src/app/shared/truncatable/truncatable-part/truncatable-part.component';
import { TruncatableComponent } from 'src/app/shared/truncatable/truncatable.component';
import { ThemedThumbnailComponent } from 'src/app/thumbnail/themed-thumbnail.component';
import { ButtonComponent } from 'src/themes/dspace-uthh/app/shared/components/UI/button/button.component';


@listableObjectComponent('PublicationSearchResult', ViewMode.ListElement, undefined, 'dspace-uthh')
@listableObjectComponent(ItemSearchResult, ViewMode.ListElement, undefined, 'dspace-uthh')
@Component({
  selector: 'ds-item-search-result-list-element',
  standalone: true,
  imports: [NgIf, RouterLink, ThemedThumbnailComponent, NgClass, ThemedBadgesComponent, TruncatableComponent, TruncatablePartComponent, NgFor, AsyncPipe, ButtonComponent],
  templateUrl: './item-search-result-list-element.component.html',
  styleUrls: [
    './item-search-result-list-element.component.scss'],
})
export class ItemSearchResultListElementComponent extends BaseComponent implements OnInit {
  ngOnInit(): void {
    super.ngOnInit();
  }
}
