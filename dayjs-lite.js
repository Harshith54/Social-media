// super tiny time-ago helper (no external dependency)
export default function dayjs(ms) {
  const date = new Date(ms)
  return {
    fromNow() {
      const diff = Date.now() - date.getTime()
      const sec = Math.floor(diff / 1000)
      if (sec < 60) return `${sec}s ago`
      const min = Math.floor(sec / 60)
      if (min < 60) return `${min}m ago`
      const hr = Math.floor(min / 60)
      if (hr < 24) return `${hr}h ago`
      const d = Math.floor(hr / 24)
      if (d < 30) return `${d}d ago`
      const mo = Math.floor(d / 30)
      if (mo < 12) return `${mo}mo ago`
      const y = Math.floor(mo / 12)
      return `${y}y ago`
    }
  }
}
