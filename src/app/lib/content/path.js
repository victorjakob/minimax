// Editable elements on the page carry data-edit="area:path", e.g. "home:hero.title" or
// "services:items.2". These helpers read and immutably update that path in the content.

export function parseRef(ref) {
  const i = ref.indexOf(":");
  return { key: ref.slice(0, i), path: ref.slice(i + 1) };
}

const parts = (path) =>
  path ? path.split(".").map((p) => (/^\d+$/.test(p) ? Number(p) : p)) : [];

export function getPath(obj, path) {
  return parts(path).reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

export function setPath(obj, path, value) {
  const [head, ...rest] = parts(path);
  if (head === undefined) return value;
  const copy = Array.isArray(obj) ? [...obj] : { ...obj };
  copy[head] = setPath(obj?.[head], rest.join("."), value);
  return copy;
}
