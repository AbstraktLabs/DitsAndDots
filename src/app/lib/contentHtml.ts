/**
 * Content from the CMS is rendered beneath a page that already has its own
 * <h1>. A level-1 heading inside that content would be a second page title,
 * which muddies what the page is about for search engines, so it becomes an
 * <h2>. Sizes come from classes, so nothing changes visually.
 */
export function demoteH1(html: string): string {
  return html.replace(/<h1(?=[\s>])/gi, '<h2').replace(/<\/h1\s*>/gi, '</h2>');
}
