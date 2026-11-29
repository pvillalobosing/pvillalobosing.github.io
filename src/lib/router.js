import { useEffect, useState } from 'react'

// Minimal hash router: works on GitHub Pages without server configuration.
//   #/                       -> home
//   #/project/<id>           -> project page
//   #/project/<id>/board     -> PCB explorer
//   #/?s=<section>           -> home, scrolled to a section

function parse() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, query = ''] = raw.split('?')
  const parts = path.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  if (parts[0] === 'project' && parts[1]) {
    return { page: parts[2] === 'board' ? 'board' : 'project', id: parts[1] }
  }
  return { page: 'home', section: params.get('s') }
}

export function useRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const onChange = () => setRoute(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const href = {
  home: () => '#/',
  section: (s) => `#/?s=${s}`,
  project: (id) => `#/project/${id}`,
  board: (id) => `#/project/${id}/board`,
}

export function mediaUrl(projectId, file) {
  return `${import.meta.env.BASE_URL}media/${projectId}/${file}`
}

export function assetUrl(file) {
  return `${import.meta.env.BASE_URL}${file}`
}
