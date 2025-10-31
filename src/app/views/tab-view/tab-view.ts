import { Component, effect, signal } from '@angular/core';
import { Tab } from '../../components/tabs/tab/tab';
import { TabGroup } from '../../components/tabs/tab-group/tab-group';

@Component({
  selector: 'app-tab-view',
  imports: [Tab, TabGroup],
  templateUrl: './tab-view.html',
  styleUrl: './tab-view.sass'
})
export class TabView {
 tabs= signal<{label:string; content:string;}[]>([
  { label: 'Tab 1', content: 'Tab Content 1' },
  { label: 'Tab 2', content: 'Tab Content 2' },
  { label: 'Tab 3', content: 'Tab Content 3' }
 ]);

 selectedIndex = signal<number>(0);

 constructor() {
  // effect(() => {
  //  console.log('Selected Index:', this.selectedIndex(), 'EFFECT');
  // });
 }

 getSelectedTab(tab: Tab) {
  console.log('Selected Tab:', tab);
 }
 selectedIndexChange(index: number) {
  console.log('Selected Index Changed:', index);
 }
 addTab() {
  this.tabs.update(tabs => [...tabs, { label: `Tab ${tabs.length + 1}`, content: `Tab Content ${tabs.length + 1}` }]);
 }
 removeTab() {
  this.tabs.update((tabs) => tabs.filter((tab, i) => i !== tabs.length -1));
 }
}
