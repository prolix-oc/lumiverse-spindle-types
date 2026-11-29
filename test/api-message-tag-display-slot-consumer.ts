import type {
  SpindleFrontendContext,
  SpindleMessageTagDisplaySlot,
  SpindleMessageTagDisplaySlotPayload,
  SpindleMessageTagInterceptorOptions,
} from "lumiverse-spindle-types";

declare const ctx: SpindleFrontendContext;
const legacy: SpindleMessageTagInterceptorOptions = { tagName: "illustration" };
if ((ctx.host.capabilities["message-tag-display-slot-v1"] ?? 0) >= 1) {
  const unsubscribe: () => void = ctx.messages.registerTagInterceptor({
    tagName: "illustration",
    displaySlot(payload) {
      const display: SpindleMessageTagDisplaySlotPayload = payload;
      const swipe: number | undefined = display.displaySwipeIndex;
      const slot: SpindleMessageTagDisplaySlot = { key: payload.attrs.id, aspectRatio: 4 / 3 };
      void swipe;
      return payload.attrs.id ? slot : null;
    },
  }, (payload) => {
    const messageId: string | undefined = payload.messageId;
    // @ts-expect-error Render identity is not added to handler deliveries.
    payload.displaySwipeIndex;
    void messageId;
  });
  unsubscribe();
}
const omitted: SpindleMessageTagInterceptorOptions = { ...legacy, displaySlot: () => undefined };
// @ts-expect-error Slots require a numeric aspect ratio.
const invalid: SpindleMessageTagDisplaySlot = { key: "image", aspectRatio: "4/3" };
void [legacy, omitted, invalid];
