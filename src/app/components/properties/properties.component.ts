import { Component, inject, HostListener } from '@angular/core';
import { WorkflowService } from '../../services/workflow.service';
import { AGENT_CONFIGS } from '../../models/workflow.model';

@Component({
  selector: 'app-properties',
  templateUrl: './properties.component.html',
  styleUrls: ['./properties.component.scss']
})
export class PropertiesComponent {
  private ws = inject(WorkflowService);
  
  // Observable for the template to subscribe to
  agent$ = this.ws.selectedAgent$;
  configs = AGENT_CONFIGS;

  // Resizing state
  width: number = 300;
  isResizing: boolean = false;

  constructor() {}

  getConnectedNodes(agentId: string) {
    return this.ws.getConnectedNodes(agentId);
  }

  // 1. Triggered when the user clicks the resizer handle
  startResize(event: MouseEvent) {
    event.preventDefault();
    this.isResizing = true;
  }

  // 2. Listen to global mouse moves to update width
  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (!this.isResizing) return;

    // Calculate width based on mouse distance from the right edge
    const newWidth = window.innerWidth - event.clientX;

    // Constraints (Min 250px, Max 600px)
    if (newWidth > 250 && newWidth < 600) {
      this.width = newWidth;
    }
  }

  // 3. Stop resizing when mouse is released
  @HostListener('window:mouseup')
  onMouseUp() {
    this.isResizing = false;
  }

  close() {
    this.ws.setSelectedAgent(null);
  }

  // delete(id: string) {
  //   if (confirm('Delete this node?')) {
  //     this.ws.deleteAgent(id);
  //   }
  // }
}