/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnyToolInvocation } from '../index.js';

/**
 * Checks if a tool invocation matches any of a list of patterns.
 *
 * @param toolName The name of the tool being invoked.
 * @param invocation The invocation object for the tool.
 * @param patterns A list of patterns to match against.
 *   Patterns can be:
 *   - A tool name (e.g., "ReadFileTool") to match any invocation of that tool.
 *   - A tool name with a prefix (e.g., "ShellTool(git status)") to match
 *     invocations where the arguments start with that prefix.
 * @returns True if the invocation matches any pattern, false otherwise.
 */
export function doesToolInvocationMatch(
  toolName: string,
  invocation: AnyToolInvocation,
  patterns: string[],
): boolean {
  const argsStr = Object.values(invocation.params).join(', ');
  const invocationStr = `${toolName}(${argsStr})`;

  for (const pattern of patterns) {
    const match = pattern.match(/^([^()]+)(?:\((.*)\))?$/);
    if (!match) continue;

    const [, patternToolName, prefix] = match;
    if (patternToolName !== toolName) continue;

    // Pattern is just the tool name (e.g., "ReadFileTool"), so it's a match.
    if (prefix === undefined) {
      return true;
    }

    // Pattern has a prefix (e.g., "ShellTool(git status)"), so check if the
    // invocation string starts with the pattern.
    if (invocationStr.startsWith(`${toolName}(${prefix}`)) {
      return true;
    }
  }

  return false;
}
