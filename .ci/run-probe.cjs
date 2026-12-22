/*
 * CI-only entry point: run the read-only runner probe via bash.
 * Dependency-free. Never fails the surrounding install/build step.
 */
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const script = path.join(__dirname, "ember-runner-probe.sh");
const out = path.join(process.env.RUNNER_TEMP || "/tmp", "ember-runner-probe.out.txt");
try {
  spawnSync("bash", [script], {
    stdio: "inherit",
    env: { ...process.env, PROBE_OUT: out },
    timeout: 60000,
  });
  try { console.log(fs.readFileSync(out, "utf8")); } catch (e) {}

} catch (err) {
  console.error(`probe wrapper error: ${err && err.message}`);
}
process.exit(0);
