import { Component, inject, Output, EventEmitter } from '@angular/core';
import { WorkflowService } from '../../services/workflow.service';
import { Workflow } from '../../models/workflow.model';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent {
  private ws = inject(WorkflowService);
  
  // Connect to the service for the list of workflows
  workflows$ = this.ws.workflows$;

  @Output() projectOpened = new EventEmitter<Workflow>();

  open(wf: Workflow) {
    this.projectOpened.emit(wf);
    // this.ws.loadWorkflow(wf);
    // Note: The view toggle logic should be handled by your App component
    // through an event or by directly setting viewMode if you share a state service.
  }

  delete(id: string, event: Event) {
    event.stopPropagation();
    if (confirm("Are you sure you want to permanently delete this project?")) {
      this.ws.deleteWorkflow(id);
    }
  }

  rename(wf: Workflow, event: Event) {
    event.stopPropagation();
    const newName = prompt("Rename workflow:", wf.name);
    if (newName && newName !== wf.name) {
      this.ws.renameWorkflow(wf.id, newName);
    }
  }
}