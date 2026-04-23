export interface Agent { id: string; name: string; x: number; y: number; type: string; }
export interface Connection { id: string; fromId: string; toId: string; }
export interface Workflow { id: string; name: string; agents: Agent[]; connections: Connection[]; date: Date; }

export const SIDEBAR_CATEGORIES = [
  { name: 'Agents', items: ['Project', 'Business Requirement', 'Functional Requirement', 'Userstory', 'Testcase', 'Test Script',
     'RCA', 'NBA', 'Deep Eval', 'Design Document','Git Agent', 'DB Agent'] },
  { name: 'Tools', items: ['Jira',  'Script Runner', 'Log Retriever'] },
  { name: 'MCP Server', items: [ ] }
];

// export const AGENT_CONFIGS: Record<string, { color: string; icon: string }> = {
//   'Project': { color: '#f59e0b', icon: '📁 ' },
//   'Business Requirement': { color: '#3b82f6', icon: '📝 ' },
//   'Functional Requirement': { color: '#8b5cf6', icon: '⚙️ ' },
//   'Userstory': { color: '#10b981', icon: '👤 ' },
//   'Deep Eval': { color: '#F55427', icon: '🔍 ' },
//   'Testcase': { color: '#27F5B0', icon: '🧪 ' },
//   'Test Script': { color: '#F2F527', icon: '📜 ' },
//   'Script Runner': { color: '#27F5B0', icon: '🏃 ' },
//   'Design Document': { color: '#3b82f6', icon: '📝 ' },
//   'RCA': { color: '#2735F5', icon: '🩹 ' },
//   'Jira': { color: '#9127F5', icon: '🔹 ' },
//   'Retriever': { color: '#F527C8', icon: '🐕 ' }
// };


export const AGENT_CONFIGS: Record<string, { color: string}> = {
  'Project': { color: '#f59e0b'},
  'Business Requirement': { color: '#3b82f6'},
  'Functional Requirement': { color: '#8b5cf6'},
  'Userstory': { color: '#10b981'},
  'Deep Eval': { color: '#FF54F7'},
  'Testcase': { color: '#27F5B0'},
  'Test Script': { color: '#F2F527'},
  'Script Runner': { color: '#27F5B0'},
  'Design Document': { color: '#3b82F6'},
  'RCA': { color: '#2735F5'},
  'NBA': { color: '#fd731a'},
  'Jira': { color: '#9127F5'},
  'Log Retriever': { color: '#F527C8'},
  'Git Agent': { color: '#e9C4D2'},
  'DB Agent': { color: '#65C4FA'},
};