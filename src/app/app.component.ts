// import { Component, inject } from '@angular/core';
// import { WorkflowService } from './services/workflow.service';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.scss']
// })
// export class AppComponent {
//   viewMode: 'builder' | 'gallery' = 'builder';
//   private ws = inject(WorkflowService);
//   selectedAgent$ = this.ws.selectedAgent$;
// }







import { Component, inject, OnInit } from '@angular/core';
import { WorkflowService } from './services/workflow.service';
import { Agent, Workflow } from './models/workflow.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  viewMode: 'builder' | 'gallery' = 'builder';
  isSidebarOpen = true;
  isDarkMode = false; // Set to true to default to Dark Mode

  private ws = inject(WorkflowService);
  selectedAgent$ = this.ws.selectedAgent$;
  agents$ = this.ws.agents$;

  ngOnInit() {
    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
    this.applyTheme();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    // Save preference
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  private applyTheme() {
    if (this.isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  // Moved from Header
  onClear() {
    if (confirm("Clear canvas? Unsaved progress will be lost.")) {
      this.ws.clearCanvas();
    }
  }

  // Moved from Header
  onSave() {
    const success = this.ws.saveCurrentWorkflow();
    if (success) {
      this.viewMode = 'gallery'; // Automatically switch to gallery after saving
    }
  }

  openProjectFromGallery(wf: Workflow) {
    this.ws.loadWorkflow(wf);
    this.viewMode = 'builder';
  }
}