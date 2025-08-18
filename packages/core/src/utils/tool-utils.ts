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
  for (const pattern of patterns) {
    const match = pattern.match(/^([^()]+)(?:\((.*)\))?$/);
    if (!match) continue;

    const [, patternToolName, argPattern] = match;
    if (patternToolName !== toolName) continue;

    // Pattern is just the tool name (e.g., "ReadFileTool"), so it's a match.
    if (argPattern === undefined || argPattern === '') {
      return true;
    }

    // For tools with a single parameter (like ShellTool), we can reliably match.
    const paramvals = Object.values(invocation.params);
    if (paramVals.length === 1) {
      const argValue = String(paramVals[0]);
      if (argValue.startsWith(argPattern)) {
        return true;
      }
    }
    // For tools with multiple parameters, string-based matching on `Object.values` is
    // unreliable due to non-guaranteed property order. To avoid incorrect behavior,
    // this implementation doesn't attempt to match arguments for multi-parameter tools.
    // A more robust parser would be needed for that.
  }

  return false;
}
