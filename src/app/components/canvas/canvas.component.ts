// import { Component, inject } from '@angular/core';
// import { WorkflowService } from '../../services/workflow.service';
// import { AGENT_CONFIGS, Agent, Connection } from '../../models/workflow.model';
// import { CdkDragEnd } from '@angular/cdk/drag-drop';

// @Component({
//   selector: 'app-canvas',
//   templateUrl: './canvas.component.html',
//   styleUrls: ['./canvas.component.scss']
// })
// export class CanvasComponent {
//   private ws = inject(WorkflowService);
//   agents$ = this.ws.agents$;
//   connections$ = this.ws.connections$;
//   selectedAgent$ = this.ws.selectedAgent$;
//   configs = AGENT_CONFIGS;
//   sourceId: string | null = null;
//   zoomLevel = 1;


//   // --- RESTORED CONNECTION LOGIC ---
//   handlePortClick(id: string, port: 'in' | 'out', event: Event) {
//     event.stopPropagation();
//     if (port === 'out') this.sourceId = id;
//     else if (port === 'in' && this.sourceId && this.sourceId !== id) {
//       this.ws.addConnection(this.sourceId, id);
//       this.sourceId = null; // Reset after connecting
//     }
//   }

//   onWheel(event: WheelEvent) {
//     event.preventDefault();
//     const delta = event.deltaY < 0 ? 0.1 : -0.1;
//     this.zoomLevel = Math.min(Math.max(this.zoomLevel + delta, 0.3), 2);
//   }

//   deleteAgent(id: string) {
//     this.ws.deleteAgent(id);
//   }

//   // --- RESTORED ORTHOGONAL LINES ---
//   getAgent(id: string) { 
//     return this.ws.currentAgents.find((a: Agent) => a.id === id); 
//   }

//   generateStepPath(conn: Connection): string {
//     const from = this.getAgent(conn.fromId);
//     const to = this.getAgent(conn.toId);
//     if (!from || !to) return '';
//     const x1 = from.x + 200, y1 = from.y + 40, x2 = to.x, y2 = to.y + 40;
//     const midX = x1 + (x2 - x1) / 2;
//     return `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
//   }

//   getMidX(c: Connection) {
//     const f = this.getAgent(c.fromId), t = this.getAgent(c.toId);
//     return f && t ? (f.x + 200 + t.x) / 2 : 0;
//   }

//   getMidY(c: Connection) {
//     const f = this.getAgent(c.fromId), t = this.getAgent(c.toId);
//     return f && t ? (f.y + 40 + t.y + 40) / 2 : 0;
//   }

//   deleteConnection(id: string, event: Event) {
//     event.stopPropagation();
//     this.ws.deleteConnection(id); // Ensure this method exists in your service
//   }

//   onDragEnded(event: CdkDragEnd, agent: Agent) {
//     const transform = event.source.getFreeDragPosition();
//     this.ws.updateAgentPosition(agent.id, agent.x + transform.x, agent.y + transform.y);
//     event.source.reset();
//   }

//   selectAgent(agent: Agent, event: Event) {
//     event.stopPropagation();
//     this.ws.setSelectedAgent(agent);
//   }

//   deselect() {
//     this.ws.setSelectedAgent(null);
//   }
// }






import { Component, inject } from '@angular/core';
import { WorkflowService } from '../../services/workflow.service';
import { AGENT_CONFIGS, Agent, Connection } from '../../models/workflow.model';
import { CdkDragEnd } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent {
  private ws = inject(WorkflowService);
  
  // Data streams
  agents$ = this.ws.agents$;
  connections$ = this.ws.connections$;
  selectedAgent$ = this.ws.selectedAgent$;
  
  // Configurations
  configs = AGENT_CONFIGS;
  
  // State for zoom and connections
  zoomLevel: number = 1;
  sourceId: string | null = null;

  /**
   * Zoom Logic
   */
  onWheel(event: WheelEvent) {
    event.preventDefault();
    const delta = event.deltaY < 0 ? 0.1 : -0.1;
    this.zoomLevel = Math.min(Math.max(this.zoomLevel + delta, 0.3), 2);
  }

  resetZoom() {
    this.zoomLevel = 1;
  }

  /**
   * Connection Logic
   */
  handlePortClick(id: string, port: 'in' | 'out', event: Event) {
    event.stopPropagation();
    if (port === 'out') {
      this.sourceId = id;
    } else if (port === 'in' && this.sourceId && this.sourceId !== id) {
      this.ws.addConnection(this.sourceId, id);
      this.sourceId = null; 
    }
  }

  deleteConnection(id: string, event: Event) {
    event.stopPropagation();
    this.ws.deleteConnection(id);
  }

  /**
   * SVG Path Generation (Orthogonal/Step Lines)
   */
  getAgent(id: string) {
    return this.ws.currentAgents.find((a: Agent) => a.id === id);
  }

  generateStepPath(conn: Connection): string {
    const from = this.getAgent(conn.fromId);
    const to = this.getAgent(conn.toId);
    if (!from || !to) return '';

    // Calculate ports (Out port of source to In port of target)
    const x1 = from.x + 200, y1 = from.y + 40;
    const x2 = to.x, y2 = to.y + 40;
    
    const midX = x1 + (x2 - x1) / 2;
    return `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
  }

  getMidX(c: Connection) {
    const f = this.getAgent(c.fromId), t = this.getAgent(c.toId);
    return f && t ? (f.x + 200 + t.x) / 2 : 0;
  }

  getMidY(c: Connection) {
    const f = this.getAgent(c.fromId), t = this.getAgent(c.toId);
    return f && t ? (f.y + 40 + t.y + 40) / 2 : 0;
  }

  /**
   * Node Interactions
   */
  onDragEnded(event: CdkDragEnd, agent: Agent) {
    // Get the distance moved from the original starting point
    const transform = event.source.getFreeDragPosition();
    
    // To prevent overlapping/jumping, we calculate the absolute new position 
    // based on the current zoom.
    const finalX = agent.x + (transform.x / this.zoomLevel);
    const finalY = agent.y + (transform.y / this.zoomLevel);
    
    this.ws.updateAgentPosition(agent.id, finalX, finalY);
    
    // Crucial: Reset the internal CDK drag position so the next drag starts fresh
    event.source.reset();
  }

  selectAgent(agent: Agent, event: Event) {
    event.stopPropagation();
    this.ws.setSelectedAgent(agent);
  }

  deleteAgent(id: string, event: Event) {
    event.stopPropagation();
    this.ws.deleteAgent(id);
  }

  deselect() {
    this.ws.setSelectedAgent(null);
    this.sourceId = null;
  }
}