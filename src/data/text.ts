/* The long texts are written as plain lines, so they are easy to read and edit. */

/** Pairs: a heading or question on one line, its text on the next, and an empty line between pairs. */
export const pairs = (text: string) => text.trim().split('\n\n').map((p) => p.split('\n') as [string, string]);

/** Sections: "# Title", "![what the photo shows](photo)", "## List title", "- list item". Other lines are paragraphs. */
export const sections = (text: string) =>
  text.trim().split('\n\n').map((part) => {
    const s = { title: '', image: '', alt: '', text: [] as string[], listTitle: '', list: [] as string[], after: [] as string[] };
    for (const line of part.split('\n')) {
      const [, mark, rest] = line.match(/^(#+|-|!)\s?(.*)$/) ?? [];
      if (mark === '#') s.title = rest;
      else if (mark === '##') s.listTitle = rest;
      else if (mark === '-') s.list.push(rest);
      else if (mark === '!') [s.alt, s.image] = rest.slice(1, -1).split('](');
      else (s.list.length ? s.after : s.text).push(line);
    }
    return s;
  });
