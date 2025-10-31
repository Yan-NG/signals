import { Component, computed, effect, EffectRef, signal, untracked, OnInit, inject, Injector } from '@angular/core';

@Component({
  selector: 'app-signals-view',
  imports: [],
  templateUrl: './signals-view.html',
  styleUrl: './signals-view.sass'
})
export class SignalsView  implements OnInit {
//property:type = value; changes for property = signal<type>(initialValue);
selectedIndex= signal<number>(3);
//we can use this.selectedIndex() to get the value
//and this.selectedIndex.set(newValue) to set a new value
//we can also use this.selectedIndex.update(oldValue => newValue) to update the value based on the old value
count=signal<number>(0);

//Computed signals can't be overwritten directly
//we can only update them based on other signals
computedTest=computed(()=>{
  return `Index is ${this.selectedIndex()} and count is ${this.count()}`;
});

tabs=signal<{label:string; content:string}[]>([{label:'Tab 1', content:'Content 1'}]);

computedLength=computed(()=>{
  return this.tabs().length;
});
firstLabel=computed(()=>{
  return this.tabs()[0]?.label ?? 'No Tabs';
});

effectRef!:EffectRef;
injector=inject(Injector);

constructor() {
  // effect((onCleanup) => {
  //   const count = this.count();
  //   const timer = setTimeout(() => {
  //     // console.log(`Index is ${this.selectedIndex()} and count is ${this.count()}`) //this won't work here
  //     console.log(`Count changed to ${count}`);
  //   },2000)


  //   onCleanup(() => {clearTimeout(timer);}); //onCleanup is called when the effect is re-run or destroyed and is used to clean up resources

  // }); // we can use effect to run a function whenever a signal changes
  // //effect gets run once when defined and then whenever any signal used inside changes

  // effect(() => {
  //   console.log(`Index is ${this.selectedIndex()},
  //    and count is ${untracked(()=>this.count())}`) // we can use untracked to read a signal without tracking it for changes
  //    // in this case, the effect will only re-run when selectedIndex changes
  //    //we can also use untracked(this.count) to pass the function reference directly
  // });

}

ngOnInit(){
  this.effectRef =  effect(() => {
    console.log(`Index is ${this.selectedIndex()},
     and count is ${untracked(()=>this.count())}`)  // to use effectRef in ngOnInit, we need to define the effect inside ngOnInit
  }, {injector: this.injector}); // we can pass the injector to the effect to make it work inside ngOnInit
}

addToIndex(){
  this.selectedIndex.set(10);
  // this.selectedIndex.update(oldIndex => oldIndex +1);
}
incrementCount(){
  this.count.update(oldCount => oldCount+1);//++ is not allowed here
  this.effectRef.destroy(); // we can destroy the effectRef to stop it from running
}

addTab(){
  const tablength=this.tabs().length;
  const newTab={label:`Tab ${tablength+1}`, content:`Content ${tablength+1}`};
  // this.tabs().push(newTab) // this modification is not detected by the computed signals
  // we need to return a new array to trigger the change detection and use update method
  // this.tabs.update(tabs => [...tabs, newTab]); // workaround to trigger change detection
  // this.tabs.update(oldTabs => [...oldTabs, newTab]);
  this.tabs()[0].label= 'Modified Tab 1'; // modifying an object inside the array
  //when we mutate the value of a signal the computed signals depending on it are not triggered therefore we need to return a new array/object to trigger change detection
}
renoveTab(){
  // this.tabs.update(oldTabs => oldTabs.slice(0, -1));
  // this.tabs().pop(); // this modification is not detected by the computed signals
  // we need to return a new array to trigger the change detection and use update method
  // this.tabs.update(tabs => {return tabs.filter((tab,i)=> i !== tabs.length-1)}); // workaround to trigger change detection
  this.tabs.update(tabs => {
    // const newTabs = oldTabs.slice();
    // newTabs[0].label = 'Modified Tab 1 Again'; // modifying an object inside the array
    // return newTabs;

    tabs[0].label = 'Modified Tab 1 Again'; // modifying an object inside the array
    return [...tabs] // example with spread operator to trigger change detection
  });
}

}
