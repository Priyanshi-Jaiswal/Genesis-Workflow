// import { Component, Output, EventEmitter, inject, Input } from '@angular/core';
// import { WorkflowService } from '../../services/workflow.service';

// @Component({
//   selector: 'app-header',
//   templateUrl: './header.component.html',
//   styleUrls: ['./header.component.scss']
// })
// export class HeaderComponent {
//   private ws = inject(WorkflowService);  

//   @Input() isDarkMode: boolean = true;
//   @Output() viewChange = new EventEmitter<'builder' | 'gallery'>();
//   @Output() toggleSidebar = new EventEmitter<void>();
//   @Output() toggleTheme = new EventEmitter<boolean>();
//   currentView: 'builder' | 'gallery' = 'builder';
  
//   // Observables for UI badges and conditional buttons
//   workflows$ = this.ws.workflows$;
//   agents$ = this.ws.agents$;

//   toggle(){
//     // this.isShowSideNav = !this.isShowSideNav;
//     // this.appService.sideNavShowEvent(this.isShowSideNav);
//   }

//   onThemeClick() {
//     this.toggleTheme.emit(!this.isDarkMode);
//   }

//   changeView(view: 'builder' | 'gallery') {
//     this.currentView = view;
//     this.viewChange.emit(view);
//   }

//   onClear() {
//     if (confirm("Clear canvas? Unsaved progress will be lost.")) {
//       this.ws.clearCanvas();
//     }
//   }

//   onSave() {
//     const name = prompt('Enter a name for your new workflow:');
//     if (name) this.ws.saveWorkflow(name);
//   }
// }



/*
import { Component, Output, EventEmitter, inject, Input } from '@angular/core';
import { WorkflowService } from '../../services/workflow.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  private ws = inject(WorkflowService);  

  @Input() isDarkMode: boolean = true;
  @Output() viewChange = new EventEmitter<'builder' | 'gallery'>();
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() toggleTheme = new EventEmitter<boolean>();
  currentView: 'builder' | 'gallery' = 'builder';
  
  workflows$ = this.ws.workflows$;
  agents$ = this.ws.agents$;

  // Emits the event to the parent (app.component) to hide/show the sidebar
  toggle() {
    this.toggleSidebar.emit();
  }

  onThemeClick() {
    this.toggleTheme.emit(!this.isDarkMode);
  }

  changeView(view: 'builder' | 'gallery') {
    this.currentView = view;
    this.viewChange.emit(view);
  }
}
  */





import { Component, OnInit, Output, EventEmitter, Input, inject } from '@angular/core';
import { WorkflowService } from '../../services/workflow.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @Input() isDarkMode: boolean = false;
  
  @Output() viewChange = new EventEmitter<'builder' | 'gallery'>();
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() themeToggle = new EventEmitter<void>();

  private ws = inject(WorkflowService);
  
  currentView: 'builder' | 'gallery' = 'builder';
  loginDateTime: string = '';
  user: string = 'USER';

  workflows$ = this.ws.workflows$;

  constructor(
    private router: Router, 
    public dialog: MatDialog
  ) {}

  ngOnInit() {
    this.updateUserContext();
    this.updateLoginDateTime();
  }

  updateUserContext() {
    const sessionUser = sessionStorage.getItem('user');
    this.user = sessionUser ? sessionUser.toUpperCase() : 'USER';
  }

  updateLoginDateTime() {
    this.loginDateTime = new Date().toLocaleString();
  }

  changeView(view: 'builder' | 'gallery') {
    this.currentView = view;
    this.viewChange.emit(view);
  }

  // RENAMED TO MATCH YOUR HTML
  onThemeClick() {
    this.themeToggle.emit();
  }

  toggle() {
    this.toggleSidebar.emit();
  }

  goToSettingsPage() {
    this.router.navigate(['/settings']);
  }

  logout() {
    sessionStorage.clear();
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  openAboutPopup(templateRef: any) {
    this.dialog.open(templateRef, {
      width: '450px',
      panelClass: 'neumorphic-dialog-container',
      hasBackdrop: true,
      autoFocus: false
    });
  }
}