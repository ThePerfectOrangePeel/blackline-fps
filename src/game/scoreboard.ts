// Shared scoreboard table markup for the in-match overlay, pause and result screens.

import { TEAM_NAMES } from '../config';
import type { TdmMatch } from '../sim/match';

export function scoreTablesHtml(match: TdmMatch, highlightId: number): string {
  const team = (t: 0 | 1): string => {
    const rows = match.board(t).map((c) => `
      <tr class="${c.id === highlightId ? 'me' : ''}">
        <td class="name">${c.isPlayer ? 'NIGHTJAR-1' : c.name}</td>
        <td>${c.kills}</td><td>${c.deaths}</td><td>${c.assists}</td><td>${c.score}</td>
      </tr>`).join('');
    return `
      <div class="sb-team">
        <div class="sb-team-title ${t === 0 ? 'friendly' : 'hostile'}">${TEAM_NAMES[t]} — ${match.scores[t]}</div>
        <table class="sb">
          <thead><tr><th style="text-align:left">OPERATOR</th><th>K</th><th>D</th><th>A</th><th>PTS</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  };
  return `<div class="sb-teams">${team(0)}${team(1)}</div>`;
}
