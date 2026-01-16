import { build as viteBuild } from "vite";
import { rm } from "fs/promises";

async function buildNetlify() {
  await rm("dist", { recursive: true, force: true });

  console.log("Building client for Netlify...");
  await viteBuild();
  
  console.log("Netlify build complete!");
  console.log("Output: dist/public/");
  console.log("Functions: netlify/functions/");
}

buildNetlify().catch((err) => {
  console.error(err);
  process.exit(1);
});
