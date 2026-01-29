// Detect Duplicate Files by Content
// Imagine we’re working on an logging platform. You are given a list of log files. Some files are duplicates, but they may have minor differences, including:

// Leading or trailing whitespace on lines
// Different line endings (\n vs \r\n)
// Multiple consecutive spaces
//
// Write a function FindTolerantDuplicates that groups files that are duplicated under these tolerances.
// Return only the groups that have at least two files.
import crypto from "node:crypto";

function findTolerantDuplicates(files) {
  // Helper function to normalize content
  // function normalizeContent(content) {
  //   return content
  //     .trim()
  //     .split(/\r?\n/) // Split on any line ending (\n or \r\n)
  //     .map((line) =>
  //       line
  //         .trim() // Remove leading/trailing whitespace
  //         .replace(/\s+/g, " "),
  //     ) // Collapse multiple spaces to single space
  //     .join("\n"); // Join with consistent line ending
  // }

  function normalizeContent(content) {
    return content
      .trim() // Remove leading/trailing whitespace
      .replace(/\r\n/g, "\n") // Normalize line endings
      .replace(/^[ \t]+|[ \t]+$/gm, "") // Remove leading/trailing spaces on each line (multiline mode)
      .replace(/[ \t]+/g, " "); // Collapse multiple spaces/tabs to single space
  }

  // Hash normalized content for memory efficiency with huge files
  function hashContent(content) {
    return crypto.createHash("sha256").update(content).digest("base64");
  }

  const contentMap = new Map();

  // Group files by content hash
  for (const file of files) {
    const normalized = normalizeContent(file.content);
    const hash = hashContent(normalized);

    if (!contentMap.has(hash)) {
      contentMap.set(hash, []);
    }
    contentMap.get(hash).push(file.path);
  }

  // Filter and return only groups with 2+ files
  const results = [];
  for (const group of contentMap.values()) {
    if (group.length >= 2) {
      results.push(group);
    }
  }

  return results;
}

class FileEntry {
  constructor(path, content) {
    this.path = path;
    this.content = content;
  }
}

const files = [
  new FileEntry("dir1/file1.txt", "hello  world\nthis is a test\n"),
  new FileEntry("dir2/file2.txt", "hello world\nthis is a test\n"),
  new FileEntry("dir3/file3.txt", "hello world \r\nthis is a test"),
  new FileEntry("dir4/file4.txt", "foo  bar\nanother line"),
  new FileEntry("dir5/file5.txt", "foo bar\nanother line"),
  new FileEntry("dir6/file6.txt", "foo    bar \nanother line"),
  new FileEntry("dir7/file7.txt", "unique"),
  new FileEntry("dir8/file8.txt", "print('Hello World')  "),
  new FileEntry("dir9/file9.txt", "print('Hello World')\n"),
];

console.log(findTolerantDuplicates(files));

// Output
// [
//     ["dir1/file1.txt", "dir2/file2.txt", "dir3/file3.txt"],
//     ["dir4/file4.txt", "dir5/file5.txt", "dir6/file6.txt"],
//     ["dir8/file8.txt", "dir9/file9.txt"]
// ]
