const NotFound = ({ invalidRole = false }: { invalidRole?: boolean }) => {
  const isAccessDenied = invalidRole

  return (
    <div className="relative h-screen">
      <main className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center px-4">
        <div className="text-6xl">
          <h1
            className={`font-bold ${isAccessDenied ? 'text-[#f87171]' : 'text-[#60C3CE]'}`}
          >
            {isAccessDenied ? '403' : '404'}
          </h1>
        </div>
        <h2
          className={`text-2xl mt-2 ${isAccessDenied ? 'text-[#f87171]' : 'text-gray-700'}`}
        >
          {isAccessDenied ? 'Access Denied' : 'Page Not Found'}
        </h2>
        <p className="mt-4 text-gray-500">
          {isAccessDenied
            ? 'You are logged in, but your role does not allow access to this page.'
            : 'The page you are looking for does not exist.'}
        </p>
      </main>
    </div>
  )
}

export default NotFound
