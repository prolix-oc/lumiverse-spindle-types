import type { SpindleAPI, ImageGenStreamTraceDTO, HostToWorker, WorkerToHost } from "lumiverse-spindle-types";
declare const spindle: SpindleAPI;
async function consumeSwarm(): Promise<void> {
  if ((spindle.host.capabilities["image-gen-stream-trace-v1"] ?? 0) < 1) return;
  for await (const event of spindle.imageGen.generateStream({ prompt: "test", includeTrace: true })) {
    switch (event.type) {
      case "trace": {
        const trace: ImageGenStreamTraceDTO = event;
        const elapsed: number | undefined = trace.providerElapsedMs ?? trace.hostElapsedMs;
        void elapsed;
        break;
      }
      case "status": break;
      case "preview": void event.imageDataUrl; break;
      case "done": void event.result.imageId; break;
      default: { const exhaustive: never = event; void exhaustive; }
    }
  }
}
const request: WorkerToHost = { type: "image_gen_generate_stream", requestId: "r", input: { prompt: "test", includeTrace: true } };
const response: HostToWorker = { type: "image_gen_stream_chunk", requestId: "r", event: { type: "trace", traceId: "t", action: "image-frame", atMs: 1, providerElapsedMs: 2 } };
// @ts-expect-error Trace opt-in is boolean.
spindle.imageGen.generateStream({ prompt: "test", includeTrace: "yes" });
void [consumeSwarm, request, response];
