import { mkdir, writeFile, access } from "node:fs/promises";
import { imageCredits } from "../src/config/image-credits";
async function main() {
  await mkdir("public/images", { recursive: true });
  const results = await Promise.allSettled(
    imageCredits.map(async (image) => {
      const path = `public/images/${image.file}`;
      try {
        await access(path);
        return `${image.file}: already present`;
      } catch {}
      const response = await fetch(image.download, {
        signal: AbortSignal.timeout(60000),
      });
      if (
        !response.ok ||
        !response.headers.get("content-type")?.startsWith("image/")
      )
        throw new Error(`${image.file}: HTTP ${response.status}`);
      const data = Buffer.from(await response.arrayBuffer());
      await writeFile(path, data);
      return `${image.file}: ${Math.round(data.byteLength / 1024)} KB`;
    }),
  );
  for (const result of results) {
    if (result.status === "fulfilled") console.log(result.value);
    else {
      console.error(String(result.reason));
      process.exitCode = 1;
    }
  }
}
main();
