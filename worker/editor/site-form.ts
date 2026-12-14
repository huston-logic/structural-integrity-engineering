import { CONTACT_PATH, fileForPath } from "../../src/blocks/schema.ts";

/**
 * Test support only. The template's tests write the pages of a template site: a `menu` entry on a page and the contact page at
 * /contact. On this site the menu is src/content/nav.ts and a page file may not have one (docs/SITE-DIFFERENCES.md, D7), and
 * the contact page is CONTACT_PATH (D1). The fake repository puts every page file it is given into this site's form, so the
 * template's tests run unchanged on it; a page that needs neither is left byte for byte as written. A test about a menu checks the
 * refusal instead (SITE.menuInPages, D7). Every photo a page names is added to the repository as a file, so this site's own pages
 * (which show real photos) validate in the owner rig.
 */
export function siteForm(files: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [path, text] of Object.entries(files)) {
    const isPage = /^src\/content\/pages\/[^/]+\.json$/.test(path);
    // This site's own pages show real photos; the fake repository needs those files to exist, as it does for an example item's photos.
    if (isPage) for (const [, src] of text.matchAll(/"(\/images\/[^"]+\.(?:jpe?g|png|webp))"/gi)) if (!(`public${src}` in files)) out[`public${src}`] = "image-bytes";
    if (!isPage || (!text.includes('"menu"') && !text.includes('"/contact'))) {
      out[path] = text;
      continue;
    }
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      out[path] = text;
      continue;
    }
    delete data["menu"];
    const moved = JSON.stringify(data, null, 2).replaceAll('"/contact#book"', `"${CONTACT_PATH}#book"`).replaceAll('"/contact/thanks"', `"${CONTACT_PATH}/thanks"`).replaceAll('"/contact"', `"${CONTACT_PATH}"`);
    const moved2 = (JSON.parse(moved) as { path?: unknown }).path;
    out[typeof moved2 === "string" && moved2.startsWith("/") ? `src/content/pages/${fileForPath(moved2)}` : path] = `${moved}\n`;
  }
  return out;
}
