import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const pluginDir = dirname(fileURLToPath(import.meta.url));

// The published bundle (dist/index.js) inlines Zod and Axios, whose MIT
// licenses require their copyright and permission notices to accompany
// copies or substantial portions of the code.
describe("third-party license notices", () => {
  const notices = readFileSync(join(pluginDir, "THIRD_PARTY_NOTICES"), "utf-8");

  test("includes the Zod MIT notice", () => {
    expect(notices).toContain("Copyright (c) 2025 Colin McDonnell");
  });

  test("includes the Axios MIT notice", () => {
    expect(notices).toContain(
      "Copyright (c) 2014-present Matt Zabriskie & Collaborators",
    );
  });

  test("includes the MIT permission grant", () => {
    expect(notices).toContain("Permission is hereby granted, free of charge");
  });

  test("THIRD_PARTY_NOTICES is shipped in the published package", () => {
    const pkg = JSON.parse(
      readFileSync(join(pluginDir, "package.json"), "utf-8"),
    );
    expect(pkg.files).toContain("THIRD_PARTY_NOTICES");
  });
});
