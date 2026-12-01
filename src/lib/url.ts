/** Resolve a path under the deployed base (e.g. /Edgar.Cv/). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
