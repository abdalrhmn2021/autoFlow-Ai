import { WorkflowNode, WorkflowEdge  } from "@/lib/workflow/types";
import {Template} from "@/lib/templates/types"

export const T1_NODES: WorkflowNode[] = [
  {
    id: "node-1",
    type: "webhook",
    position: { x: 100, y: 100 },
    data: {
      label: "Incoming Email Webhook",
      config: {
        method: "POST",
        schema: {
          subject: "string",
          body: "string",
          sender: "string",
        },
      },
    },
  },

  {
    id: "node-2",
    type: "ai",
    position: { x: 100, y: 300 },
    data: {
      label: "Analyze & Draft Reply",
      config: {
        model: "gpt-4o",
        systemPrompt:
          "You are a helpful customer support agent. Analyze the incoming email and draft a polite response.",
        userPrompt:
          "Subject: {{node-1.body.subject}}\nBody: {{node-1.body.body}}\nSender: {{node-1.body.sender}}",
        temperature: 0.7,
      },
    },
  },

  // 👇 نود 3: تحسين الرد
  {
    id: "node-3",
    type: "http_request",
    position: { x: 100, y: 500 },
    data: {
      label: "Improve Tone & Clarity",
      config: {
        model: "gpt-4o",
        systemPrompt:
          "Rewrite the response to be clearer, more professional and friendly.",
        userPrompt: "{{node-2.output}}",
        temperature: 0.5,
      },
    },
  },

  // 👇 نود 4: فحص جودة
  {
    id: "node-4",
    type: "send_email",
    position: { x: 100, y: 700 },
    data: {
      label: "Quality Check",
      config: {
        model: "gpt-4o",
        systemPrompt:
          "Check the message for tone, grammar, and completeness. Return ONLY the final corrected version.",
        userPrompt: "{{node-3.output}}",
        temperature: 0.3,
      },
    },
  },

  // 👇 نود 5: إرسال الرد
  {
    id: "node-5",
    type: "http_request",
    position: { x: 400, y: 700 },
    data: {
      label: "Send Email Reply",
      config: {
        method: "POST",
        url: "https://api.your-email-service.com/send",
        body: {
          to: "{{node-1.body.sender}}",
          subject: "Re: {{node-1.body.subject}}",
          message: "{{node-4.output}}",
        },
      },
    },
  },

  // 👇 نود 6: تسجيل العملية
  {
    id: "node-6",
    type: "send_email",
    position: { x: 400, y: 500 },
    data: {
      label: "Log Conversation",
      config: {
        level: "info",
        message:
          "Email processed for {{node-1.body.sender}} with subject {{node-1.body.subject}}",
      },
    },
  },
];

export const T1_EDGES: WorkflowEdge[] = [
  {
    id: "e1-2",
    source: "node-1",
    target: "node-2",
    sourceHandle: "output",
    targetHandle: "input",
  },
  {
    id: "e2-3",
    source: "node-2",
    target: "node-3",
    sourceHandle: "output",
    targetHandle: "input",
  },
  { id: "e3-4", source: "node-3", target: "node-4" },
  { id: "e4-5", source: "node-4", target: "node-5" },
  { id: "e2-6", source: "node-2", target: "node-6" },
];

export const T2_NODES: WorkflowNode[] = [
  {
    id: "node-1",
    type: "webhook",
    position: { x: 100, y: 100 },
    data: {
      label: "New Lead Form",
      config: {
        method: "POST",
        schema: {
          name: "string",
          email: "string",
          companySize: "Number",
          dugget: "string",
          message: "string",
        },
      },
    },
  },
  {
    id: "node-2",
    type: "ai",
    position: { x: 100, y: 300 },
    data: {
      label: "Score Lead",
      config: {
        model: "gpt-4o",
        systemPrompt:
          "You are a sales expert. Score this lead from 0-100 based on their budget and company size. Return ONLY a JSON object.",
        userPrompt:
          "Company Size: {{node-1.body.companySize}}\nBudget: {{node-1.body.budget}}\nMessage: {{node-1.body.message}}",
        jsonMode: true,
      },
    },
  },

  {
    id: "node-3",
    type: "http_request",
    position: { x: 100, y: 550 },
    data: {
      label: "Sync to CRM",
      config: {
        url: "https://api.crm.com/v1/leads",
        method: "POST",
        headers: {
          Authorization: "Bearer YOUR_API_KEY",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "{{node-1.body.name}}",
          email: "{{node-1.body.email}}",
          score: "{{node-2.output.score}}",
          notes: "{{node-2.output.reason}}",
        }),
      },
    },
  },
];
export const T2_EDGES: WorkflowEdge[] = [
  {
    id: "e1-2",
    source: "node-1",
    target: "node-2",
    sourceHandle: "output",
    targetHandle: "input",
  },
  {
    id: "e2-3",
    source: "node-2",
    target: "node-3",
    sourceHandle: "output",
    targetHandle: "input",
  },
  
];

export const REAL_TEMPLATES: Template[] = [
  {
    id: "template-email-auto-responder",
    name: "Smart Email Auto Responder",
    description:
      "Automatically analyze incoming emails using AI and send a personalized response based on sentiment.",
    category: "Customer Support",
    tags: ["AI", "Email", "Automation"],
    difficulty: "Intermediate",
    triggerNode: "webhook",
    version: 1,
    nodes: T1_NODES,
    edges: T1_EDGES,
    viewport: { x: 0, y: 0, zoom: 1 },
    isPopular: true,
  },

  {
    id: "template-lead-scoring",
    name: "Lead Qualification Bot",
    description:
      "Process new leads from a webhook, score them with AI, and notify your sales team via HTTP request.",
    category: "Sales",
    tags: ["Sales", "Lead Gen", "Webhook"],
    difficulty: "Beginner",
    triggerNode: "webhook",
    version: 1,
    nodes: T2_NODES,
    edges: T2_EDGES,
    viewport: { x: 0, y: 0, zoom: 1 },
    isNew: true,
  },
];
