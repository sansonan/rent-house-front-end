import { Component, inject, input, signal } from '@angular/core';
import { Room } from '../../models/room';
import { RoomService } from '../../services/room.service';
import { RoomListParams } from '../../models/room-list-params';
import { sanitizeIdentifier } from '@angular/compiler';
import { PropertyCardComponent } from '../property-card/property-card.component';
import { NgClass } from '../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-properties-grid',
  imports: [PropertyCardComponent],
  templateUrl: './properties-grid.component.html',
  styleUrl: './properties-grid.component.css',
})
export class PropertiesGridComponent {
  private roomService = inject(RoomService);
  rooms = signal<Room[]>([]);
  // rooms: Room[] = [];

  filter = input.required<RoomListParams>();
  constructor() {
    toObservable(this.filter)
      .pipe(
        switchMap((f) => this.roomService.list(f)),
        takeUntilDestroyed(),
      )
      .subscribe((page) => {
        this.rooms.set(page.content);
      });
  }

  // params: RoomListParams = { page: 0, size: 2, priceMin: null, priceMax: null };

  // ngOnInit(): void {
  //   this.loadData();
  // }

  // loadData() {
  //   this.roomService.list(this.params).subscribe((data) => {
  //     // console.log(data);
  //     this.rooms.set(data.content);
  //     // this.rooms = data.content;
  //   });
  // }
}
