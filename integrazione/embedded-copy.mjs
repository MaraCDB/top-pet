const LAB_ONLY = ['sw.js', 'parents.js', 'parents-area'];
const LAB_ONLY_TAGS = ['<script src="parents-area/parents-area.classic.js"></script>', '<script src="parents.js"></script>'];

/** Tells whether a file or folder of `site`, given by its path inside `site`, goes into the copy for Top Pop Ville. */
export function isCopied(relativePath) {
  return !LAB_ONLY.includes(relativePath.split(/[\\/]/)[0]);
}

/** Returns the page without the scripts of the parents area. Throws when one of them is not there exactly once. */
export function removeParentsArea(page) {
  return LAB_ONLY_TAGS.reduce((text, tag) => {
    const pieces = text.split(tag);
    if (pieces.length !== 2) throw new Error(`site/index.html must contain this tag exactly once: ${tag}`);
    return pieces.join('');
  }, page);
}
