export function healthCheck(): { status: string; timestamp: Date } {
  return {
    status: "ok",
    timestamp: new Date(),
  };
}
