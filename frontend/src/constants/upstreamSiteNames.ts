/**
 * 上游地址 -> 网站名 的固定前端映射。
 * 仅用于运营财务页展示；上游账号删除或改名不会影响这里的网站名。
 */
export const UPSTREAM_SITE_NAMES: Record<string, string> = {
  'api.aigo0.com': '派大星',
}

export function normalizeUpstreamBaseUrlHost(baseUrl: string): string {
  const trimmed = baseUrl.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    return parsed.hostname.toLowerCase().replace(/\.$/, '')
  } catch {
    return trimmed
      .replace(/^[a-z]+:\/\//i, '')
      .split(/[/?#]/)[0]
      .replace(/:\d+$/, '')
      .toLowerCase()
      .replace(/\.$/, '')
  }
}

export function getUpstreamSiteName(baseUrl: string): string {
  return UPSTREAM_SITE_NAMES[normalizeUpstreamBaseUrlHost(baseUrl)] ?? ''
}
