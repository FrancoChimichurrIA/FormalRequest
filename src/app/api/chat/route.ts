import {
  convertToModelMessages,
  streamText,
  type UIMessage,
} from "ai";
import { DEFAULT_MODEL } from "@/lib/ai/model";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: DEFAULT_MODEL,
    system:
      "Sos el asistente de ChimichurrIA. Respondé en español rioplatense, claro y concreto. Ayudás a ordenar operaciones, automatizar con IA y capacitar equipos.",
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
