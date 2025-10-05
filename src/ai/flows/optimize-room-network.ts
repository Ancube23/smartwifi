'use server';
/**
 * @fileOverview An AI agent to optimize network settings for a specific room based on a photo.
 *
 * - optimizeRoomNetwork - A function that handles the room network optimization process.
 * - OptimizeRoomNetworkInput - The input type for the optimizeRoomNetwork function.
 * - OptimizeRoomNetworkOutput - The return type for the optimizeRoomNetwork function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeRoomNetworkInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a room, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  roomName: z.string().describe('The name of the room (e.g., Living Room, Office).'),
});
export type OptimizeRoomNetworkInput = z.infer<typeof OptimizeRoomNetworkInputSchema>;

const OptimizeRoomNetworkOutputSchema = z.object({
  identifiedDevices: z.array(z.string()).describe('A list of network-connected devices identified in the photo.'),
  suggestedOptimizations: z.string().describe('A paragraph of suggested optimizations for the room, including device prioritization and Wi-Fi frequency management.'),
});
export type OptimizeRoomNetworkOutput = z.infer<typeof OptimizeRoomNetworkOutputSchema>;

export async function optimizeRoomNetwork(
  input: OptimizeRoomNetworkInput
): Promise<OptimizeRoomNetworkOutput> {
  return optimizeRoomNetworkFlow(input);
}

const optimizeRoomNetworkPrompt = ai.definePrompt({
  name: 'optimizeRoomNetworkPrompt',
  input: {schema: OptimizeRoomNetworkInputSchema},
  output: {schema: OptimizeRoomNetworkOutputSchema},
  prompt: `You are a network optimization expert. Your task is to analyze an image of a room, identify network-connected devices, and provide network optimization suggestions for that room. The room is named '{{{roomName}}}'.

Based on the provided photo, please perform the following:
1.  Identify all visible devices that typically connect to a Wi-Fi network (e.g., TV, laptop, smart speaker, game console, smartphone, tablet, etc.).
2.  Based on the types of devices and the likely use-case for the room (e.g., a living room is for entertainment, an office for work), suggest network optimizations.
3.  Your suggestions should include which devices to prioritize (e.g., give high priority to a game console or work laptop) and recommendations for Wi-Fi frequency management (e.g., "Suggest moving stationary, high-bandwidth devices like the Smart TV and Game Console to the 5GHz band for better performance, while leaving mobile devices on the 2.4GHz band for better range.").

Photo of the room: {{media url=photoDataUri}}

Provide your response in a structured JSON format.`,
});

const optimizeRoomNetworkFlow = ai.defineFlow(
  {
    name: 'optimizeRoomNetworkFlow',
    inputSchema: OptimizeRoomNetworkInputSchema,
    outputSchema: OptimizeRoomNetworkOutputSchema,
  },
  async input => {
    const {output} = await optimizeRoomNetworkPrompt(input);
    return output!;
  }
);
