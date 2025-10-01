import { Client as WorkflowClient } from '@upstash/workflow';
import { QSTASH_URL, QSTASH_TOKEN } from './env.js';
if (!QSTASH_URL || !QSTASH_TOKEN) {
    throw new Error('QSTASH_URL and QSTASH_TOKEN must be set in environment variables');
}
export const workflowClient = new WorkflowClient({
    baseUrl: QSTASH_URL,
    token: QSTASH_TOKEN
});
//# sourceMappingURL=upstash.js.map