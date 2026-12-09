/**
 * On a computer, Enter sends the message and Shift+Enter makes a new line. On a phone Enter stays a new line:
 * the arrow sends. Never sends while a word is still being composed (Vietnamese Telex, Chinese, Korean input).
 */
export function enterSends(e: { key?: string; shiftKey?: boolean; isComposing?: boolean }, platform: string): boolean {
  return platform === 'web' && e.key === 'Enter' && !e.shiftKey && !e.isComposing;
}
