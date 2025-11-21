import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-9xl font-bold text-primary-300">404</h1>
        <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you are looking for might have been removed or is temporarily unavailable.
        </p>
        <Link 
          to="/"
          className="btn btn-primary"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound