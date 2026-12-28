import { getPool } from "../src/db/pool";
import { createRepositories } from "../src/repositories/pg";
import { contentBlocks, projects, timelineEvents, settings } from "./seed-data";

/**
 * Authoritative seed: upserts all initial bilingual content, then removes
 * rows that are no longer part of the seed (stale content keys, project
 * slugs, timeline events). Safe to re-run: running it twice yields the
 * same state (timeline events carry no stable id in the seed, so they are
 * replaced wholesale).
 */
async function main() {
  const pool = getPool();
  const repos = createRepositories(pool);

  for (const block of contentBlocks) await repos.content.upsert(block);
  for (const project of projects) await repos.projects.upsert(project);

  const existingEvents = await repos.timeline.list();
  for (const e of existingEvents) await repos.timeline.delete(e.id);
  for (const event of timelineEvents) await repos.timeline.upsert(event);

  for (const [key, value] of Object.entries(settings)) await repos.settings.set(key, value);

  const keepKeys = new Set(contentBlocks.map((b) => b.key));
  for (const b of await repos.content.getAll()) {
    if (!keepKeys.has(b.key)) await pool.query("DELETE FROM content_blocks WHERE key = $1", [b.key]);
  }
  const keepSlugs = new Set(projects.map((p) => p.slug));
  for (const p of await repos.projects.list()) {
    if (!keepSlugs.has(p.slug)) await repos.projects.deleteBySlug(p.slug);
  }

  console.log(
    `Seeded ${contentBlocks.length} content blocks, ${projects.length} projects, ${timelineEvents.length} timeline events, ${Object.keys(settings).length} settings.`,
  );
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
