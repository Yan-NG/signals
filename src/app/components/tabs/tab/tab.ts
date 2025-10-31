import { booleanAttribute, Component, input , OnInit, signal} from '@angular/core';

@Component({
  selector: 'app-tab',
  imports: [],
  templateUrl: './tab.html',
  styleUrl: './tab.sass'
})
export class Tab  {

  label = input.required<string>(); // if we use input.required we don't need to set an initial value
  disabled =input<boolean, unknown>(false, {transform: booleanAttribute}); // we can set a different type for the input and the internal signal
  active = signal(false);

  // disabled = input<boolean | string, string>(false, {transform: (value:string) => 'false'}); // transform allows us to convert input values
  // ngOnInit() {
  //   console.log('Tab label:', this.label());
  // }

}
