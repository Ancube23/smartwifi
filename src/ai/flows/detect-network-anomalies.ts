'use server';
/**
 * @fileOverview An AI agent to detect network anomalies, intrusions, and suspicious activity.
 *
 * - detectNetworkAnomalies - A function that handles the network anomaly detection process.
 * - DetectNetworkAnomaliesInput - The input type for the detectNetworkAnomalies function.
 * - DetectNetworkAnomaliesOutput - The return type for the detectNetworkAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectNetworkAnomaliesInputSchema = z.object({
  networkTrafficData: z
    .string()
    .describe(
      'A string containing network traffic data, including timestamps, source and destination IPs, ports, and packet sizes.'
    ),
  userActivityLogs: z
    .string()
    .describe('A string containing user activity logs, including login/logout times, accessed resources, and actions performed.'),
  securityAlerts: z
    .string()
    .describe(
      'A string containing existing security alerts from intrusion detection systems or firewalls.'
    ),
});
export type DetectNetworkAnomaliesInput = z.infer<
  typeof DetectNetworkAnomaliesInputSchema
>;

const DetectNetworkAnomaliesOutputSchema = z.object({
  anomalies: z
    .array(z.string())
    .describe('A list of detected network anomalies, intrusions, and suspicious activities.'),
  severityLevels: z
    .array(z.string())
    .describe('A list of severity levels for each detected anomaly.'),
  recommendations: z
    .array(z.string())
    .describe('A list of recommended actions to address the detected anomalies.'),
});
export type DetectNetworkAnomaliesOutput = z.infer<
  typeof DetectNetworkAnomaliesOutputSchema
>;

export async function detectNetworkAnomalies(
  input: DetectNetworkAnomaliesInput
): Promise<DetectNetworkAnomaliesOutput> {
  return detectNetworkAnomaliesFlow(input);
}

const detectNetworkAnomaliesPrompt = ai.definePrompt({
  name: 'detectNetworkAnomaliesPrompt',
  input: {schema: DetectNetworkAnomaliesInputSchema},
  output: {schema: DetectNetworkAnomaliesOutputSchema},
  prompt: `You are an AI expert specializing in network security and anomaly detection.

You will analyze network traffic data, user activity logs, and existing security alerts to identify potential network anomalies, intrusions, and suspicious activities. For each anomaly, you will determine its severity level and provide recommendations for addressing it.

Analyze the following data:

Network Traffic Data: {{{networkTrafficData}}}

User Activity Logs: {{{userActivityLogs}}}

Security Alerts: {{{securityAlerts}}}

Based on your analysis, identify any anomalies, intrusions, or suspicious activities, and provide severity levels and recommendations for each.

Output in JSON format:
{
  "anomalies": ["Anomaly 1", "Anomaly 2", ...],
  "severityLevels": ["High", "Medium", ...],
  "recommendations": ["Recommendation 1", "Recommendation 2", ...]
}
`,
});

const detectNetworkAnomaliesFlow = ai.defineFlow(
  {
    name: 'detectNetworkAnomaliesFlow',
    inputSchema: DetectNetworkAnomaliesInputSchema,
    outputSchema: DetectNetworkAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await detectNetworkAnomaliesPrompt(input);
    return output!;
  }
);
