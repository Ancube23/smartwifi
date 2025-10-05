'use server';

/**
 * @fileOverview An AI agent to detect network congestion and optimize device traffic.
 *
 * - optimizeNetworkTraffic - A function that handles the network optimization process.
 * - OptimizeNetworkTrafficInput - The input type for the optimizeNetworkTraffic function.
 * - OptimizeNetworkTrafficOutput - The return type for the optimizeNetworkTraffic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeNetworkTrafficInputSchema = z.object({
  networkData: z
    .string()
    .describe(
      'A JSON string containing real-time network data, including device MAC addresses, IP addresses, upload/download speeds, and connection quality.'
    ),
});
export type OptimizeNetworkTrafficInput = z.infer<typeof OptimizeNetworkTrafficInputSchema>;

const OptimizeNetworkTrafficOutputSchema = z.object({
  congestionDetected: z.boolean().describe('Whether network congestion is detected.'),
  trafficSpikePredicted: z.boolean().describe('Whether a traffic spike is predicted.'),
  suggestedOptimizations: z
    .string()
    .describe(
      'A list of suggested optimizations, including device prioritization and bandwidth allocation adjustments.'
    ),
});
export type OptimizeNetworkTrafficOutput = z.infer<typeof OptimizeNetworkTrafficOutputSchema>;

export async function optimizeNetworkTraffic(
  input: OptimizeNetworkTrafficInput
): Promise<OptimizeNetworkTrafficOutput> {
  return optimizeNetworkTrafficFlow(input);
}

const optimizeNetworkTrafficPrompt = ai.definePrompt({
  name: 'optimizeNetworkTrafficPrompt',
  input: {schema: OptimizeNetworkTrafficInputSchema},
  output: {schema: OptimizeNetworkTrafficOutputSchema},
  prompt: `You are an AI network traffic optimizer. You will analyze the provided network data to detect congestion, predict traffic spikes, and suggest optimizations.

  Network Data: {{{networkData}}}

  Based on this data, determine if there is congestion, predict any traffic spikes, and suggest optimizations to prioritize or throttle devices dynamically. Return a JSON object with congestionDetected, trafficSpikePredicted, and suggestedOptimizations fields. suggestedOptimizations should be a text description of the optimizations to make.

  Ensure the suggested optimizations are clear and actionable.
`,
});

const optimizeNetworkTrafficFlow = ai.defineFlow(
  {
    name: 'optimizeNetworkTrafficFlow',
    inputSchema: OptimizeNetworkTrafficInputSchema,
    outputSchema: OptimizeNetworkTrafficOutputSchema,
  },
  async input => {
    const {output} = await optimizeNetworkTrafficPrompt(input);
    return output!;
  }
);
