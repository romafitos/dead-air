// DEAD AIR hand-in program (Node 22, standard library only).
// It copies the static game in game/ and the maker's screenshots in screenshots/ to the output
// folder and writes dossier.json with the kit's buildDossier, exactly once, the same bytes every run.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url)); // the repo, wherever the grader mounts it
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'; // /output in the grader, a local folder outside it

// Clear only what sits inside the output folder: the grader mounts it and owns the folder itself.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) rmSync(join(outDir, entry), { recursive: true, force: true });

cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, limits));
