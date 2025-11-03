export interface TheRooms {
  availableRooms: number;
  totalNumberOfRooms: number;
  bookedRooms: number;
}


export interface RoomsList {
  id?: number,
  roomNumber: string;
  roomType: string;
  amenities: string;
  price: number;
  checkinTime: Date;
  checkoutTime: Date;
  rating: number;
  photos: string;

}


export interface DialogData {
  name: string;
  animal: string;
}

export interface Task {
  name: string;
  completed: boolean;
  subtasks?: Task[];
}

export function model(value: string): string {
  return value;
}

/**
 * Media upload type
 */

export interface Fam {
  Themself: string,
  Mother: string,
  Brothers: string[],
  Sisters: string[],
  Children: string[]
}

