// Deprecated path kept only for backward compatibility with old integrations.
// New webhook URLs should use /api/webhooks/[flowId] (plural), which is
// rate-limited and queues execution instead of running it inline.
export { GET, POST } from "@/app/api/webhooks/[flowId]/route";
