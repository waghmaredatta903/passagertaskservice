import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/models/passangerinterface';
import { PassangerService } from 'src/app/services/passanger.service';

@Component({
  selector: 'app-passanger',
  templateUrl: './passanger.component.html',
  styleUrls: ['./passanger.component.scss']
})
export class PassangerComponent implements OnInit {


  passengerArray: Array<Ipassenger> = [];

  constructor(
    private passengerService: PassangerService) { }

  ngOnInit(): void {
    this.getAllPassengers();
  }

  getAllPassengers(): void {
    this.passengerArray = this.passengerService.getAllPassengers();
  }

  get totalCheckIn(): number {
    return this.passengerArray.filter( passenger => passenger.checkedIn ).length;
  }

  onUpdatePassenger(updatedPassenger: Ipassenger): void {

    this.passengerService.updatePassenger(updatedPassenger);
    this.getAllPassengers();
  }

  onRemovePassenger(id: number): void {

    this.passengerService.removePassenger(id);
    this.getAllPassengers();
  }

  trackById(index: number, passenger: Ipassenger): number {
    return passenger.id;
  }

}
