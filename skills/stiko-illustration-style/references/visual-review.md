# Visual review

1. **Render the actual SVGs** on light and dark backgrounds at 96, 48 and 16 px:
   ```text
   node <skill-dir>/scripts/render_review_sheet.mjs <dir>/review.png 96,48,16 <dir>/a.svg <dir>/b.svg
   ```
   It needs `sharp` in the current directory. Without it, show the SVGs in a browser at the same sizes.
2. **Get a fresh look.** If you can start a subagent, give it the [inspector prompt](inspector-prompt.md), the reference boards and the sheet, and nothing else. If not, do the same checks yourself and say so.
3. **Fix one blocker at a time:** silhouette, then defining features and overlaps, then color.
4. **Finish on evidence:** stop when nothing blocks recognition or style at the intended size.
