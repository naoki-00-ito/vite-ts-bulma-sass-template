const testConsole = (text: string) => {
  // biome-ignore lint/suspicious/noConsole: Report the demo lifecycle events.
  console.warn(`[TEST CONSOLE] ${text}`);
};

export default testConsole;
