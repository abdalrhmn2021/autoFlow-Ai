import { NodeDefinition } from "./types";
import { Webhook, Globe, Mail, Bot } from "lucide-react";

export const NODE_REGISTRY: Record<string, NodeDefinition> = {
  webhook: {
    type: "webhook",
    label: "Webhook",
    category: "trigger",
    description: "Starts the workflow when a webhook is called.",
    icon: Webhook,
    configSchema: [],
  },
  http_request: {
    type: "http_request",
    label: "HTTP Request",
    category: "action",
    description: "Make an HTTP request to an external API.",
    icon: Globe,
    configSchema: [
      {
        name: "method",
        label: "Method",
        type: "select",
        options: [
          { label: "GET", value: "GET" },
          { label: "POST", value: "POST" },
          { label: "PUT", value: "PUT" },
          { label: "DELETE", value: "DELETE" },
        ],
        defaultValue: "GET",
        required: true,
      },
      {
        name: "url",
        label: "URL",
        type: "text",
        placeholder: "https://api.example.com",
        required: true,
      },
      {
        name: "headers",
        label: "Headers (JSON)",
        type: "textarea",
        placeholder: '{"Content-Type": "application/json"}',
        required: false,
      },
      {
        name: "body",
        label: "Body (JSON)",
        type: "textarea",
        placeholder: '{"key": "value"}',
        required: false,
      },
    ],
  },
  email: {
    type: "send_email",
    label: "Send Email",
    category: "action",
    description: "Send an email to a recipient.",
    icon: Mail,
    configSchema: [
      {
        name: "to",
        label: "To",
        type: "text",
        placeholder: "user@example.com",
        required: true,
      },
      {
        name: "subject",
        label: "Subject",
        type: "text",
        placeholder: "Email Subject",
        required: true,
      },
      {
        name: "body",
        label: "Body",
        type: "textarea",
        placeholder: "Enter email content...",
        required: true,
      },
    ],
  },
  ai_generate_text: {
    type: "ai",
    label: "AI Assistant",
    category: "action",
    description: "Process text using AI/LLM.",
    icon: Bot,
    configSchema: [
      {
        name: "prompt",
        label: "Prompt",
        type: "textarea",
        placeholder: "Enter your prompt for the AI...",
        required: true,
      },
      {
        name: "model",
        label: "Model",
        type: "select",
        options: [
          { label: "GPT-4", value: "gpt-4" },
          { label: "GPT-3.5 Turbo", value: "gpt-3.5-turbo" },
          { label: "Claude", value: "claude" },
        ],
        defaultValue: "gpt-3.5-turbo",
        required: true,
      },
      {
        name: "temperature",
        label: "Temperature",
        type: "number",
        defaultValue: 0.7,
        required: false,
      },
    ],
  },
};

export const NODE_TYPES_LIST =Object.values(NODE_REGISTRY) 

// Helper function to get node definition by type
export function getNodeDefinition(type: string): NodeDefinition | undefined {
  return NODE_REGISTRY[type];
}

// Helper function to get all nodes of a specific category
export function getNodesByCategory(category: "trigger" | "action"): NodeDefinition[] {
  return Object.values(NODE_REGISTRY).filter((node) => node.category === category);
}

// Helper function to get all trigger nodes
export function getTriggerNodes(): NodeDefinition[] {
  return getNodesByCategory("trigger");
}

// Helper function to get all action nodes
export function getActionNodes(): NodeDefinition[] {
  return getNodesByCategory("action");
}