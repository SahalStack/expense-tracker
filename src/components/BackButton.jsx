import { Link } from "react-router-dom"

const BackButton = () => {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-zinc-700 transition-colors duration-150"
    >
      <span>←</span>
      <span className="hidden sm:inline">Back to Dashboard</span>
    </Link>
  )
}

export default BackButton