import { describe, expect, it } from "vitest";
import { canEdit, canManage } from "../src/features/documents/authorization";
import { SaveQueue } from "../src/features/documents/saveQueue";
import { validateImportFile, parseImportedText } from "../src/features/file-import/parser";
import { isSupabaseConfigured } from "../src/lib/supabase/config";

describe("document authorization", () => {
  it("allows owners and editors to edit but not viewers", () => {
    expect(canEdit("owner")).toBe(true);
    expect(canEdit("editor")).toBe(true);
    expect(canEdit("viewer")).toBe(false);
  });

  it("restricts management to owners", () => {
    expect(canManage("owner")).toBe(true);
    expect(canManage("editor")).toBe(false);
    expect(canManage("viewer")).toBe(false);
  });
});

describe("Supabase configuration", () => {
  it("requires a project URL and publishable key instead of placeholders", () => {
    const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const originalKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    try {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      expect(isSupabaseConfigured()).toBe(false);

      process.env.NEXT_PUBLIC_SUPABASE_URL = "https://your-project.supabase.co";
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "your-publishable-key";
      expect(isSupabaseConfigured()).toBe(false);

      process.env.NEXT_PUBLIC_SUPABASE_URL = "https://project.supabase.co";
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "test-publishable-key";
      expect(isSupabaseConfigured()).toBe(true);
    } finally {
      if (originalUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      else process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
      if (originalKey === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      else process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = originalKey;
    }
  });
});

describe("document autosave queue", () => {
  it("serializes writes so an older request cannot finish after a newer one", async () => {
    const writes: number[] = [];
    let releaseFirst: () => void = () => {};
    const queue = new SaveQueue<{ content: number }>(async ({ content }) => {
      writes.push(content);
      if (content === 1) await new Promise<void>((resolve) => { releaseFirst = resolve; });
    });

    const first = queue.enqueue({ content: 1 });
    const second = queue.enqueue({ content: 2 });
    releaseFirst();
    await Promise.all([first, second]);

    expect(writes).toEqual([1, 2]);
  });
});

describe("file import", () => {
  it("rejects unsupported file types", () => {
    expect(() => validateImportFile("report.pdf", "application/pdf", 100)).toThrow(
      "Only TXT and Markdown files are supported",
    );
  });

  it("rejects files larger than 1 MB", () => {
    expect(() => validateImportFile("notes.md", "text/markdown", 1024 * 1024 + 1)).toThrow(
      "smaller",
    );
  });

  it("preserves markdown headings and lists", () => {
    const content = parseImportedText("notes.md", "# Plan\n- First\n- Second\n\n1. One");
    expect(content.content[0]).toMatchObject({ type: "heading", attrs: { level: 1 } });
    expect(content.content[1].type).toBe("bulletList");
    expect(content.content[2].type).toBe("orderedList");
  });
});
