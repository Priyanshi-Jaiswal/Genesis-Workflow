import { Component, inject } from '@angular/core';
import { AGENT_CONFIGS, SIDEBAR_CATEGORIES } from '../../models/workflow.model';
import { WorkflowService } from '../../services/workflow.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  private ws = inject(WorkflowService);
  configs = AGENT_CONFIGS;
  categories = SIDEBAR_CATEGORIES;

  // addAgent(type: string) {
  //   this.ws.addAgent({ id: 'a' + Date.now(), name: type, type: type, x: 50, y: 50 });
  // }

  addAgent(type: string) {
    // Adding a slight random offset so new nodes don't perfectly overlap
    const randomOffset = Math.floor(Math.random() * 40); 
    
    this.ws.addAgent({ 
      id: 'a' + Date.now(), 
      name: type, 
      type: type, 
      x: 100 + randomOffset, 
      y: 100 + randomOffset 
    });
  }
}