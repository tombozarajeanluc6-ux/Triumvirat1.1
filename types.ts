
export enum AppMode {
  CHAT = 'CHAT',
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  LIVE = 'LIVE',
  SIMULATION = 'SIMULATION',
  STRATEGIST = 'STRATEGIST',
  MENTAL_PALACE = 'MENTAL_PALACE',
  TACTICAL_MAP = 'TACTICAL_MAP',
  STUDIO = 'STUDIO',
  NEURAL_NETWORK = 'NEURAL_NETWORK',
  APP_BUILDER = 'APP_BUILDER', 
  ABOUT = 'ABOUT'
}

export type AgentPersona = 'SYSTEM' | 'DEDALE' | 'HEPHAISTOS' | 'PROMETHEE' | 'ARCHITECTE';

export interface Attachment {
  type: 'image' | 'video' | 'file';
  url: string; 
  mimeType?: string;
  metadata?: string; 
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
  isEdited?: boolean; 
  editCount?: number;
  groundingMetadata?: any;
  attachments?: Attachment[];
  thoughtGraph?: MindMapData; 
  tacticalData?: TacticalMapData; 
  functionCalls?: any[]; 
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: Date;
  params: string;
}

export interface GeneratedApp {
  id: string;
  name: string;
  code: string; 
  version: number;
  status: 'DRAFT' | 'STABLE' | 'ERROR';
  logs: string[];
}

export type VideoStyle = 'CYBERPUNK' | 'VHS' | 'CINEMATIC' | 'DREAM';

export interface VideoState {
  isGenerating: boolean;
  videoUrl: string | null;
  progress: number;
  status: string;
}

export type ModelType = 'gemini-2.5-flash' | 'gemini-3-pro-preview' | 'gemini-2.5-flash-lite' | 'gemini-emergency-backup' | 'custom-llm';

export interface ChatConfig {
  model: ModelType;
  useSearch: boolean;
  useThinking: boolean;
  systemInstruction?: string; 
  activeAgentId?: string; 
}

// --- TACTICAL MAP & WARGAME TYPES ---
export interface TacticalMarker {
  id: string;
  lat: number;
  lng: number;
  label: string;
  type: 'FRIENDLY' | 'HOSTILE' | 'RESOURCE' | 'TARGET';
  description: string;
  // War Stats
  hp?: number;
  maxHp?: number;
  attack?: number;
  range?: number; // En degrés (approx)
  faction?: 'USER' | 'AI';
  status?: 'IDLE' | 'MOVING' | 'ATTACKING' | 'DESTROYED';
}

export interface TacticalMapData {
  center: [number, number];
  zoom: number;
  markers: TacticalMarker[];
}

export interface WarAction {
    unitId: string;
    action: 'MOVE' | 'ATTACK' | 'WAIT';
    targetId?: string; // Pour attack
    destination?: [number, number]; // Pour move
    reasoning?: string; // Le stratège explique son coup
}

// --- AGI / AGENT TYPES ---
export interface AgentTask {
  id: string;
  title: string;
  description: string;
  status: 'PENDING' | 'WORKING' | 'REVIEWING' | 'COMPLETED' | 'FAILED';
  result?: string;
  attachment?: Attachment;
  attempts: number;
  qualityScore?: number;
  critique?: string;
  logs?: string[]; 
}

export interface AgentPlan {
  goal: string;
  tasks: AgentTask[];
}

// --- MENTAL PALACE TYPES ---
export interface MindNode {
  id: string;
  label: string;
  type: 'ROOT' | 'CONCEPT' | 'FACT' | 'QUESTION';
  description: string;
  owner?: AgentPersona; 
  x?: number;
  y?: number;
  parentId?: string;
}

export interface MindEdge {
  source: string;
  target: string;
  label?: string;
}

export interface MindMapData {
  nodes: MindNode[];
  edges: MindEdge[];
  visibility?: 'VISIBLE' | 'INTERNAL'; 
}

// --- SYSTEM EVOLUTION TYPES ---
export interface AgentStats {
    logic: number;
    creativity: number;
    chaos: number;
    speed: number;
}

export interface TrainingLog {
    epoch: number;
    timestamp: Date;
    changeSummary: string;
    performanceDelta: number; 
}

export interface AgentCoreData {
    name: string;
    role: string;
    systemInstruction: string;
    temperature: number;
    stats: AgentStats;
    level: number;
    experience: number;
    generation: number; 
    trainingHistory: TrainingLog[];
    knowledgeBase: string[]; 
}

export interface SystemModule {
  id: string;
  name: string;
  type: 'STYLE_PATCH' | 'KERNEL_SCRIPT' | 'MEMORY_ENGRAM' | 'AGENT_CORE';
  code: string; 
  active: boolean;
  version: number;
  createdAt: Date;
}
