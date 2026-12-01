// Public assets must also load when the site lives under a repository path.
export function assetUrl(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
