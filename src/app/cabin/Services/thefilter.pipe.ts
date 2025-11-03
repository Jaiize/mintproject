import { Pipe, PipeTransform } from '@angular/core';
import { RoomsList } from '../../Roomie';

@Pipe({
  name: 'thefilter',
  standalone: true
})

export class ThefilterPipe implements PipeTransform {

  // creating filter should be done at API level(backend) not this way

  transform(host: RoomsList[], thePrice: number): RoomsList[] {
    return host.filter((strainer) => strainer.price <= thePrice)
  }

}
