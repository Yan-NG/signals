import { Component, output, Output, EventEmitter, contentChild, contentChildren, model, effect } from '@angular/core';
import { Tab } from '../tab/tab';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab-group',
  imports: [],
  templateUrl: './tab-group.html',
  styleUrl: './tab-group.sass'
})
export class TabGroup {
  tabSelected = output<Tab>();
  // @Output() tabSelecteD = new EventEmitter<number>();
  tabs = contentChildren(Tab);

  selectedIndex =model<number>(0); //we use model instead of input to have a reactive property
  // constructor() {
  //   this.tabSelected.emit(1);
  //   this.tabSelecteD.emit(1);
  //   this.tabSelected.pipe().subscribe(console.log);//we can't use rxjs operators directly on output properties if we use signals
  //   this.tabSelecteD.pipe().subscribe();
  //  }
  constructor() {
    effect(() => {
      this.selectedIndex.set(this.limitedTabIndex(this.selectedIndex()));
      this.selectedTab(this.selectedIndex());
    });
  }
  selectTab(index: number) {
    if(this.tabs().at(index)?.disabled()){
      return;
    }
    this.selectedIndex.set(index);
  }
  selectedTab(index: number) {
    this.tabs().forEach((tab, i) => {
      if(index === i){
        tab.active.set(true)
        this.tabSelected.emit(tab)
        return;
      }
      tab.active.set(false)
    });
  }
  limitedTabIndex(index: number){
  const value = Math.min(this.tabs().length -1, Math.max(index, 0));
  return value;
  }
}
