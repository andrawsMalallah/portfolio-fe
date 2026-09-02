const DEFAULT_SITE_TITLE = 'John Doe'

export function logoLetterFromTitle(title) {
  const trimmed = title?.trim()
  if (!trimmed) {
    return DEFAULT_SITE_TITLE.split(/\s+/)[0].charAt(0).toUpperCase()
  }

  return trimmed.split(/\s+/)[0].charAt(0).toUpperCase()
}

export function firstNameFromTitle(title) {
  const trimmed = title?.trim()
  if (!trimmed) {
    return DEFAULT_SITE_TITLE.split(/\s+/)[0]
  }

  return trimmed.split(/\s+/)[0]
}

export function buildFaviconSvg(letter) {
  const char = letter.toUpperCase().slice(0, 1) || DEFAULT_SITE_TITLE.charAt(0).toUpperCase()

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" fill="#050709"/>
  <path d="M4 4h8v1H5v7H4V4zm20 0v8h-1V5h-7V4h8zM4 28V20h1v7h7v1H4zm24 0h-8v-1h7v-7h1v8z" fill="#00f0ff" opacity="0.5"/>
  <text x="16" y="22" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="16" fill="#00f0ff">${char}</text>
</svg>`

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export function resolveSiteTitle(siteTitleFromApi) {
  return siteTitleFromApi?.trim() || DEFAULT_SITE_TITLE
}

export function applySiteBranding(siteTitleFromApi) {
  const title = resolveSiteTitle(siteTitleFromApi)
  const letter = logoLetterFromTitle(title)

  document.title = `${title} — Portfolio`

  let link = document.querySelector("link[rel='icon']")
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }

  link.type = 'image/svg+xml'
  link.href = buildFaviconSvg(letter)

  return { title, letter }
}

export { DEFAULT_SITE_TITLE }
