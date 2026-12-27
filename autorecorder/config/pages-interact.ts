/** Page group "interact": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const C = 'my-copilot-app/src/components/interact';
const P = 'my-copilot-app/src/pages';
const B = 'backend/src/agent';

export const PAGES_INTERACT: PageDefinition[] = [
  {
    id: 'shared-state', name: 'Shared State (Vue)', videoName: 'SharedState', videoFile: '15-SharedState',
    docPath: 'shared-state', route: '/shared-state',
    ideFile: `${C}/shared-state/SharedWorkspace.vue`, startLine: 1, endLine: 36,
    extraTabs: [
      { filePath: `${B}/tools.ts`, startLine: 27, endLine: 39 },
      { filePath: `${B}/tools.ts`, startLine: 268, endLine: 280 },
      { filePath: `${P}/SharedStateApp.vue`, startLine: 1, endLine: 12 },
    ],
    prompt: 'Please remember that my favourite colour is green.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'shared-state-rendering', name: 'Render agent state in your app (Vue)', videoName: 'SharedStateRendering', videoFile: '16-SharedStateRendering',
    docPath: 'shared-state/rendering-in-app', route: '/shared-state-rendering',
    ideFile: `${C}/rendering/Canvas.vue`, startLine: 1, endLine: 53,
    extraTabs: [{ filePath: `${P}/RenderingInAppApp.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Mark the prototype item as done.', // the doc's own check step
    waitAfterPromptMs: 8000,
    // The doc promises the prototype item's data-done flips to true on the canvas.
    expectUi: [{ name: 'prototype-done', selector: 'li[data-done="true"]', text: 'Build a prototype' }],
  },
  {
    id: 'shared-state-streaming', name: 'State Streaming (Vue)', videoName: 'SharedStateStreaming', videoFile: '17-SharedStateStreaming',
    docPath: 'shared-state/streaming', route: '/shared-state-streaming',
    ideFile: `${C}/streaming/StreamingDocument.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${B}/tools.ts`, startLine: 300, endLine: 327 },
      { filePath: `${P}/StreamingApp.vue`, startLine: 1, endLine: 12 },
    ],
    prompt: 'Write a short four line poem about the sea.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'shared-state-readonly', name: 'Agent Read-Only Context (Vue)', videoName: 'SharedStateReadonly', videoFile: '18-SharedStateReadonly',
    docPath: 'shared-state/agent-readonly', route: '/shared-state-readonly',
    ideFile: `${C}/readonly/WorkspaceContext.vue`, startLine: 1, endLine: 15,
    extraTabs: [{ filePath: `${P}/AgentReadonlyApp.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Which workspace am I in right now?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'hitl', name: 'HITL Overview (Vue)', videoName: 'HumanInTheLoop', videoFile: '19-HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '/hitl',
    ideFile: `${C}/hitl/MeetingApproval.vue`, startLine: 1, endLine: 17,
    extraTabs: [
      { filePath: `${C}/hitl/TimePickerCard.vue`, startLine: 1, endLine: 17 },
    ],
    prompt: 'Please book an onboarding call with the sales team, my name is Sam.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'use-interrupt', name: 'Pausing the Agent for Input (Vue)', videoName: 'UseInterrupt', videoFile: '20-UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: '/use-interrupt',
    ideFile: `${C}/interrupt/MeetingChat.vue`, startLine: 1, endLine: 35,
    extraTabs: [
      { filePath: `${B}/scheduling.ts`, startLine: 19, endLine: 47 },
      { filePath: `${B}/agents.ts`, startLine: 220, endLine: 235 },
      { filePath: `${P}/UseInterruptApp.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Book a call with the sales team to discuss pricing.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'headless-interrupts', name: 'Headless Interrupts (Vue)', videoName: 'HeadlessInterrupts', videoFile: '21-HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '/headless-interrupts',
    ideFile: `${C}/interrupt/HeadlessInterruptPanel.vue`, startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: `${B}/agents.ts`, startLine: 91, endLine: 106 },
      { filePath: `${P}/HeadlessInterruptsApp.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Prepare the governed action.', // sent by the page's own Start button (kickOff)
    waitAfterPromptMs: 5000,
  },
  {
    id: 'governed-actions', name: 'Governed Actions (Vue)', videoName: 'GovernedActions', videoFile: '22-GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: `${C}/governed/GovernedActionTool.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${C}/governed/GovernedActionCard.vue`, startLine: 1, endLine: 44 },
      { filePath: `${C}/governed/GovernedActionApproval.vue`, startLine: 1, endLine: 58 },
      { filePath: `${P}/GovernedActionsApp.vue`, startLine: 1, endLine: 14 },
    ],
    prompt: 'Send an email to bob at example dot com saying hi. Before sending, call approve_governed_action with id a1, summary Send email to Bob, tool send_email, reference POL-7, verdict require_approval.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'webmcp', name: 'WebMCP (Vue)', videoName: 'WebMcp', videoFile: '23-WebMcp',
    docPath: 'webmcp', route: '/webmcp',
    ideFile: `${C}/webmcp/OrderSearch.vue`, startLine: 1, endLine: 19,
    extraTabs: [{ filePath: `${P}/WebmcpApp.vue`, startLine: 1, endLine: 13 }],
    prompt: 'Use the searchOrders tool to find my open orders.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'subagents', name: 'Sub-Agents (Vue)', videoName: 'SubAgents', videoFile: '24-SubAgents',
    docPath: 'multi-agent/subagents', route: '/subagents',
    ideFile: `${B}/tools.ts`, startLine: 59, endLine: 123,
    extraTabs: [
      { filePath: `${B}/tools.ts`, startLine: 331, endLine: 351 },
      { filePath: `${B}/prompts.ts`, startLine: 196, endLine: 203 },
      { filePath: `${P}/SubagentsApp.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Write a short paragraph about why the sky is blue.',
    waitAfterPromptMs: 15000,
  },
];
