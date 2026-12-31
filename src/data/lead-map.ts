// The nine workflows of the lead system, for the interactive map on the home page.
// Node positions come from lead-workflows.json, taken from the exported n8n files.
import canvases from './lead-workflows.json';

export type Canvas = {
  nodes: { name: string; type: string; x: number; y: number }[];
  edges: number[][];
};

type Workflow = {
  id: keyof typeof canvases;
  label: string;
  title: string;
  does: string;
  tested: string;
  level: 'full' | 'part' | 'none';
  icon: string;
  // Centre of the node on the 760 x 430 map (wide) and the 340 x 548 map (narrow).
  wide: [number, number];
  narrow: [number, number];
};

const list: Workflow[] = [
  { id: 'WF01', label: 'Instagram', title: 'Instagram lead capture', does: 'Receives an Instagram-style lead, validates it, checks for duplicates and stores it.', tested: 'Checked for configuration errors. Not run yet.', level: 'none', icon: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7M17 7h.01', wide: [70, 80], narrow: [38, 40] },
  { id: 'WF02', label: 'Website', title: 'Website lead capture', does: 'Receives a website form lead, validates it, checks for duplicates and stores it.', tested: 'New, duplicate and invalid leads were tested.', level: 'part', icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', wide: [70, 240], narrow: [208, 40] },
  { id: 'WF03', label: 'Consent', title: 'Shared processing', does: 'Reads the stored lead and stops if consent is missing. Otherwise passes it on to qualification and scoring.', tested: 'Suppression and one consenting lead were tested.', level: 'part', icon: 'M12 3l7 3v5c0 5-3 8-7 10c-4-2-7-5-7-10V6zM9 12l2 2l4-4', wide: [225, 160], narrow: [118, 132] },
  { id: 'WF04', label: 'AI reads', title: 'AI qualification', does: 'Asks the language model for facts only, then checks the JSON. Falls back to rules if the answer is not valid.', tested: 'Worked on a sample lead and a prompt injection message.', level: 'part', icon: 'M12 3l2 6l6 2l-6 2l-2 6l-2-6l-6-2l6-2zM19 17v4M17 19h4', wide: [380, 160], narrow: [118, 224] },
  { id: 'WF05', label: 'Code scores', title: 'Scoring and routing', does: 'Adds up a fixed 100-point rubric in code and chooses follow-up or human review.', tested: 'One lead ran through it. Other routes were tested with mock data.', level: 'part', icon: 'M8 7l-5 5l5 5M16 7l5 5l-5 5M13.5 5l-3 14', wide: [535, 160], narrow: [118, 316] },
  { id: 'WF06', label: 'Follow-up', title: 'Follow-up scheduler', does: 'Creates a follow-up job in business hours and prevents a second pending job for the same lead.', tested: 'Job creation and the duplicate guard were tested.', level: 'part', icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l3 2', wide: [690, 80], narrow: [38, 408] },
  { id: 'WF07', label: 'Human review', title: 'Human review', does: 'Holds uncertain leads for a person to approve or reject, and escalates reviews left open too long.', tested: 'Decisions were tested. Escalation was not.', level: 'part', icon: 'M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8M4 21c0-4 3.5-6 8-6s8 2 8 6', wide: [690, 240], narrow: [208, 408] },
  { id: 'WF08', label: 'Errors', title: 'Error handling', does: 'Logs workflow errors and puts failed follow-up jobs back in the queue.', tested: 'Retry rules were tested with mock data. Not attached to the other workflows yet.', level: 'none', icon: 'M12 4l9 16H3zM12 10v4M12 17h.01', wide: [225, 340], narrow: [38, 506] },
  { id: 'WF09', label: 'Evaluation', title: 'Evaluation', does: 'Runs 30 synthetic leads through qualification and compares the results with the expected answers.', tested: 'Only 4 of 30 leads were evaluated before API credits ran out.', level: 'none', icon: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6', wide: [380, 340], narrow: [208, 506] },
];

export const workflows = list.map((w) => ({ ...w, canvas: canvases[w.id] as Canvas }));
export const nodeTotal = workflows.reduce((sum, w) => sum + w.canvas.nodes.length, 0);

// The path a lead takes. In the exported files WF03 calls WF04 and then WF05.
export const calls: { from: string; to: string; support?: boolean }[] = [
  { from: 'WF01', to: 'WF03' },
  { from: 'WF02', to: 'WF03' },
  { from: 'WF03', to: 'WF04' },
  { from: 'WF04', to: 'WF05' },
  { from: 'WF05', to: 'WF06' },
  { from: 'WF05', to: 'WF07' },
  { from: 'WF09', to: 'WF04', support: true },
];
