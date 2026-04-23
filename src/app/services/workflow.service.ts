import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Agent, Connection, Workflow } from '../models/workflow.model';

@Injectable({ providedIn: 'root' })
export class WorkflowService {
  private agents = new BehaviorSubject<Agent[]>([]);
  private connections = new BehaviorSubject<Connection[]>([]);
  private selectedAgent = new BehaviorSubject<Agent | null>(null);
  private workflows = new BehaviorSubject<Workflow[]>([]);

  agents$ = this.agents.asObservable();
  connections$ = this.connections.asObservable();
  selectedAgent$ = this.selectedAgent.asObservable();
  workflows$ = this.workflows.asObservable();

  private activeWorkflowId: string | null = null;

  // --- Getters ---
  get currentAgents(): Agent[] { return this.agents.value; }
  get currentConnections(): Connection[] { return this.connections.value; }

  // --- Agent Methods ---
  addAgent(agent: Agent) { 
    this.agents.next([...this.agents.value, agent]); 
  }
  
  updateAgentPosition(id: string, x: number, y: number) {
    const list = this.agents.value.map(a => a.id === id ? { ...a, x, y } : a);
    this.agents.next(list);
  }

  deleteAgent(id: string) {
    this.agents.next(this.agents.value.filter(a => a.id !== id));
    this.connections.next(this.connections.value.filter(c => c.fromId !== id && c.toId !== id));
    if (this.selectedAgent.value?.id === id) this.setSelectedAgent(null);
  }

  setSelectedAgent(agent: Agent | null) { 
    this.selectedAgent.next(agent); 
  }

  // --- Connection Methods ---
  addConnection(fromId: string, toId: string) {
    const id = 'c_' + Date.now();
    this.connections.next([...this.connections.value, { id, fromId, toId }]);
  }

  deleteConnection(id: string) {
    this.connections.next(this.connections.value.filter(c => c.id !== id));
  }

  saveCurrentWorkflow() {
    const agentsCopy = JSON.parse(JSON.stringify(this.agents.value));
    const connectionsCopy = JSON.parse(JSON.stringify(this.connections.value));

    if (this.activeWorkflowId) {
      // UPDATE EXISTING
      const list = this.workflows.value.map(wf => {
        if (wf.id === this.activeWorkflowId) {
          return { ...wf, agents: agentsCopy, connections: connectionsCopy, date: new Date() };
        }
        return wf;
      });
      this.workflows.next(list);
    } else {
      // CREATE NEW
      const name = prompt('Enter New Project Name:');
      if (!name) return false;

      const newWf: Workflow = {
        id: 'wf_' + Date.now(),
        name: name,
        agents: agentsCopy,
        connections: connectionsCopy,
        date: new Date()
      };
      this.workflows.next([newWf, ...this.workflows.value]);
    }
    
    this.clearCanvas(); // Clear canvas after save as requested
    return true; // Return true to signal successful save
  }

  // --- Workflow & Gallery Methods ---
  saveWorkflow(name: string) {
    const newWf: Workflow = {
      id: 'wf_' + Date.now(),
      name: name,
      agents: JSON.parse(JSON.stringify(this.agents.value)),
      connections: JSON.parse(JSON.stringify(this.connections.value)),
      date: new Date()
    };
    this.workflows.next([newWf, ...this.workflows.value]);
    alert(`Workflow "${name}" saved!`);
  }

  loadWorkflow(wf: Workflow) {
    this.activeWorkflowId = wf.id;
    this.agents.next(JSON.parse(JSON.stringify(wf.agents)));
    this.connections.next(JSON.parse(JSON.stringify(wf.connections)));
  }

  clearCanvas() {
    this.activeWorkflowId = null; // Reset tracking
    this.agents.next([]);
    this.connections.next([]);
  }

  deleteWorkflow(id: string) {
    this.workflows.next(this.workflows.value.filter(w => w.id !== id));
  }

  renameWorkflow(id: string, newName: string) {
    const list = this.workflows.value.map(w => w.id === id ? { ...w, name: newName } : w);
    this.workflows.next(list);
  }

  getConnectedNodes(agentId: string): { in: Agent[], out: Agent[] } {
    const connected = { in: [] as Agent[], out: [] as Agent[] };
    const currentAgents = this.agents.value;
    
    this.connections.value.forEach(conn => {
      if (conn.toId === agentId) {
        const source = currentAgents.find(a => a.id === conn.fromId);
        if (source) connected.in.push(source);
      }
      if (conn.fromId === agentId) {
        const target = currentAgents.find(a => a.id === conn.toId);
        if (target) connected.out.push(target);
      }
    });
    return connected;
  }
}