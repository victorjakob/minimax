// Fills anything missing from saved content with the default, so a field added to the
// site later still shows something before the owner edits it. Lists are taken as saved.
export function withDefaults(defaults, saved) {
  if (saved === undefined || saved === null) return defaults;
  if (Array.isArray(defaults) || Array.isArray(saved)) return saved;
  if (
    typeof defaults !== "object" ||
    defaults === null ||
    typeof saved !== "object"
  )
    return saved;
  const out = { ...defaults };
  for (const [k, v] of Object.entries(saved))
    out[k] = withDefaults(defaults[k], v);
  return out;
}
