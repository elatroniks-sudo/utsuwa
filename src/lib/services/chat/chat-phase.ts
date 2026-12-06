// Import the generated message functions by explicit path (not the barrel):
// this module is also unit-tested under bare Node, which cannot resolve the
// paraglide `messages` directory import.
import { app_chat_phase_remembering } from '../../paraglide/messages/app_chat_phase_remembering.js';
import { app_chat_phase_looking } from '../../paraglide/messages/app_chat_phase_looking.js';
import { app_chat_phase_thinking } from '../../paraglide/messages/app_chat_phase_thinking.js';

/** What the companion is actually doing while a turn is in flight. */
export type ThinkingPhase = 'remembering' | 'seeing' | 'thinking';

export function phaseLabel(phase: ThinkingPhase): string {
	// Resolve the message at call time so a locale change is picked up
	// without re-importing the module.
	switch (phase) {
		case 'remembering':
			return app_chat_phase_remembering();
		case 'seeing':
			return app_chat_phase_looking();
		case 'thinking':
			return app_chat_phase_thinking();
	}
}
