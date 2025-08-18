const LEVEL_STYLES = {
  error: "border-l-red-500 bg-red-50 dark:bg-red-950/20",
  warn: "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20",
  info: "border-l-blue-500 bg-blue-50 dark:bg-blue-950/20",
  debug: "border-l-gray-500 bg-gray-50 dark:bg-gray-950/20",
}

const LEVEL_BADGE_STYLES = {
  error: "bg-red-500 text-white",
  warn: "bg-yellow-500 text-white",
  info: "bg-blue-500 text-white",
  debug: "bg-gray-500 text-white",
}
const BASE_URL = import.meta.env.VITE_BACKEND_URL
export { LEVEL_STYLES ,  LEVEL_BADGE_STYLES,BASE_URL}