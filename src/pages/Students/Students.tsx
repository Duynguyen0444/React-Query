import { useQuery } from '@tanstack/react-query'
import { getStudents } from 'apis/student.api'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { useQueryString } from 'utils/utils'
import classNames from 'classnames'

const LIMIT = 10
export default function Students() {
  const queryString: { page?: string } = useQueryString()
  const page = Number(queryString.page) || 1

  const { data, isLoading, isPending, isFetching } = useQuery({
    queryKey: ['students', page],
    queryFn: () => {
      console.log(`🔥 API CALLED for page ${page} at ${new Date().toLocaleTimeString()}`)
      return getStudents(page, 10)
    }
    // keepPreviousData: true
  })
  const totalStudents = Number(data?.headers['x-total-count'] || 0)
  const totalPage = Math.ceil(totalStudents / LIMIT)

  return (
    <div>
      <h1 className='text-lg'>Students</h1>

      {/* Add a fetching indicator */}
      {isFetching && !isPending && (
        <div className='mb-2 rounded border-l-4 border-blue-400 bg-blue-50 p-2 text-sm'>
          🔄 <strong>Background refresh in progress...</strong> (showing cached data while fetching fresh data)
        </div>
      )}

      {/* Status indicators to show the difference between isLoading, isPending, and isFetching */}
      <div className='mb-4 rounded-lg bg-gray-100 p-4 text-sm'>
        <h2 className='mb-2 font-semibold'>React Query Status Indicators:</h2>
        <div className='mb-3 rounded bg-gray-50 p-2'>
          <strong>Current Data Status:</strong> {data ? 'Data available' : 'No data available'} |
          <strong> Cache Status:</strong> {data ? 'Cached' : 'No  cache'}
        </div>
        <div className='mb-3 rounded border-l-4 border-yellow-400 bg-yellow-50 p-2'>
          <strong>🎯 Key Insight:</strong>
          <br />
          <code>isLoading</code> = "Is this the FIRST fetch for this query key?" (cache-based)
          <br />
          <code>isPending</code> = "Can I show content to user RIGHT NOW?" (content-based)
          <br />
          <code>isFetching</code> = "Is any network request happening?" (network-based)
        </div>
        <div className='grid grid-cols-3 gap-4'>
          <div className={`rounded p-2 ${isLoading ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
            <strong>isLoading:</strong> {isLoading.toString()}
            <br />
            <small>🔍 First fetch (no cached data for this query key)</small>
            <br />
            <small className='text-xs'>Use for: Initial skeleton</small>
          </div>
          <div className={`rounded p-2 ${isPending ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
            <strong>isPending:</strong> {isPending.toString()}
            <br />
            <small>⏳ No data to show user rig ht now</small>
            <br />
            <small className='text-xs'>Use for: Main loading state</small>
          </div>
          <div className={`rounded p-2 ${isFetching ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
            <strong>isFetching:</strong> {isFetching.toString()}
            <br />
            <small>📡 Any network request in progress</small>
            <br />
            <small className='text-xs'>Use for: Background loading indicator</small>
          </div>
        </div>

        {/* Practical scenarios */}
        <div className='mt-3 rounded bg-blue-50 p-2 text-xs'>
          <div>
            <strong>💡 Real scenarios:</strong>
          </div>
          <div>
            • <strong>First page visit:</strong> isLoading=true, isPending=true, isFetching=true
          </div>
          <div>
            • <strong>Navigate to page 2:</strong> isLoading=true (new query key), isPending=true, isFetching=true
          </div>
          <div>
            • <strong>Go back to page 1:</strong> isLoading=false (cached!), isPending=false, isFetching=true
          </div>
          <div>
            • <strong>Tab focus refresh:</strong> isLoading=false, isPending=false, isFetching=true
          </div>
          <div>
            • <strong>Error + Retry:</strong> isLoading=false (cache exists), isPending=true (can't show error data),
            isFetching=true
          </div>
        </div>

        {/* Cache behavior explanation */}
        <div className='mt-3 rounded border-l-4 border-purple-400 bg-purple-50 p-2 text-xs'>
          <div>
            <strong>🧠 Cache Behavior (Stale-While-Revalidate):</strong>
          </div>
          <div>
            • <strong>Step 1:</strong> Show cached data instantly (isPending=false)
          </div>
          <div>
            • <strong>Step 2:</strong> Call API in background (isFetching=true)
          </div>
          <div>
            • <strong>Step 3:</strong> Replace cache with fresh data when API responds
          </div>
          <div>
            • <strong>Why?</strong> Better UX - no loading, always fresh data
          </div>
        </div>

        {/* Real-world usage examples */}
        <div className='mt-3 rounded border-l-4 border-green-400 bg-green-50 p-2 text-xs'>
          <div>
            <strong>🛠️ When to use each:</strong>
          </div>
          <div>
            • <strong>isLoading:</strong> Show skeleton on first visit only (better UX - no flash)
          </div>
          <div>
            • <strong>isPending:</strong> Show/hide main content (most common for conditional rendering)
          </div>
          <div>
            • <strong>isFetching:</strong> Show subtle spinner during background updates
          </div>
        </div>

        {/* PRACTICAL EXAMPLES */}
        <div className='mt-3 rounded border-l-4 border-indigo-400 bg-indigo-50 p-2 text-xs'>
          <div className='mb-2'>
            <strong>📋 Common Patterns:</strong>
          </div>
          <div className='space-y-2 font-mono text-xs'>
            <div className='rounded bg-gray-800 p-2 text-green-400'>
              <div>{'//'} Pattern 1: Skeleton on first load only</div>
              <div>{'if (isLoading) return <Skeleton />'}</div>
              <div>{'if (isPending) return <Loading />'}</div>
              <div>{'return <Content data={data} />'}</div>
            </div>

            <div className='rounded bg-gray-800 p-2 text-green-400'>
              <div>{'//'} Pattern 2: Simple show/hide</div>
              <div>{'if (isPending) return <Loading />'}</div>
              <div>{'return <Content data={data} />'}</div>
            </div>

            <div className='rounded bg-gray-800 p-2 text-green-400'>
              <div>{'//'} Pattern 3: Background refresh indicator</div>
              <div>{'<Content data={data} />'}</div>
              <div>{'if (isFetching && !isPending) show spinner'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* USE CASE 1: isLoading - Initial skeleton (first time only, no flash) */}
      {isLoading && (
        <div className='mb-4 rounded border-l-4 border-orange-400 bg-orange-50 p-3'>
          <h3 className='font-semibold text-orange-800'>🎨 USE CASE: isLoading for Initial Skeleton</h3>
          <p className='text-sm text-orange-700'>
            This only shows on FIRST visit (no cached data). Won't flash when returning to visited pages.
          </p>
          <div role='status' className='mt-3 animate-pulse'>
            <div className='mb-2 h-4 rounded bg-gray-300' />
            <div className='mb-2 h-10 rounded bg-gray-300' />
            <div className='mb-2 h-10 rounded bg-gray-300' />
            <div className='mb-2 h-10 rounded bg-gray-300' />
            <div className='h-10 rounded bg-gray-300' />
          </div>
        </div>
      )}

      {/* USE CASE 2: isPending - Main loading state (when no data to show) */}
      {isPending && (
        <div className='mb-4 rounded border-l-4 border-red-400 bg-red-50 p-3'>
          <h3 className='font-semibold text-red-800'>🎨 USE CASE: isPending for Main Loading</h3>
          <p className='text-sm text-red-700'>
            This shows whenever there's no data available to display (first time, errors, etc.)
          </p>
          <div role='status' className='mt-3 animate-pulse'>
            <div className='mb-4 h-4 rounded bg-gray-200 dark:bg-gray-700' />
            <div className='mb-2.5 h-10 rounded bg-gray-200 dark:bg-gray-700' />
            <div className='mb-2.5 h-10 rounded bg-gray-200 dark:bg-gray-700' />
            <div className='mb-2.5 h-10 rounded bg-gray-200 dark:bg-gray-700' />
            <div className='h-10 rounded bg-gray-200 dark:bg-gray-700' />
            <span className='sr-only'>Loading...</span>
          </div>
        </div>
      )}

      {/* USE CASE 3: isFetching (but not isPending) - Background refresh indicator */}
      {isFetching && !isPending && (
        <div className='mb-4 rounded border-l-4 border-blue-400 bg-blue-50 p-3'>
          <h3 className='font-semibold text-blue-800'>🎨 USE CASE: isFetching for Background Updates</h3>
          <p className='text-sm text-blue-700'>Subtle indicator while showing cached data and fetching fresh data</p>
          <div className='mt-2 flex items-center'>
            <div className='mr-2 h-4 w-4 animate-spin rounded-full border-2 border-blue-400 border-t-transparent'></div>
            <span className='text-sm text-blue-600'>Refreshing data...</span>
          </div>
        </div>
      )}

      {!isPending && (
        <Fragment>
          <div className='relative mt-6 overflow-x-auto shadow-md sm:rounded-lg'>
            <table className='w-full text-left text-sm text-gray-500 dark:text-gray-400'>
              <thead className='bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-700 dark:text-gray-400'>
                <tr>
                  <th scope='col' className='py-3 px-6'>
                    #
                  </th>
                  <th scope='col' className='py-3 px-6'>
                    Avatar
                  </th>
                  <th scope='col' className='py-3 px-6'>
                    Name
                  </th>
                  <th scope='col' className='py-3 px-6'>
                    Email
                  </th>
                  <th scope='col' className='py-3 px-6'>
                    <span className='sr-only'>Action</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data?.data.map((student) => (
                  <tr
                    key={student.id}
                    className='border-b bg-white hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-600'
                  >
                    <td className='py-4 px-6'>{student.id}</td>
                    <td className='py-4 px-6'>
                      <img src={student.avatar} alt='student' className='h-5 w-5' />
                    </td>
                    <th scope='row' className='whitespace-nowrap py-4 px-6 font-medium text-gray-900 dark:text-white'>
                      {student.last_name}
                    </th>
                    <td className='py-4 px-6'>{student.email}</td>
                    <td className='py-4 px-6 text-right'>
                      <Link
                        to='/students/1'
                        className='mr-5 font-medium text-blue-600 hover:underline dark:text-blue-500'
                      >
                        Edit
                      </Link>
                      <button className='font-medium text-red-600 dark:text-red-500'>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className='mt-6 flex justify-center'>
            <nav aria-label='Page navigation example'>
              <ul className='inline-flex -space-x-px'>
                <li>
                  {page === 1 ? (
                    <span className='cursor-not-allowed rounded-l-lg border border-gray-300 bg-white py-2 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'>
                      Previous
                    </span>
                  ) : (
                    <Link
                      className='rounded-l-lg border border-gray-300 bg-white py-2 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
                      to={`/students?page=${page - 1}`}
                    >
                      Previous
                    </Link>
                  )}
                </li>
                {Array(totalPage)
                  .fill(0)
                  .map((_, index) => {
                    const pageNumber = index + 1
                    const isActive = pageNumber === page
                    return (
                      <li key={pageNumber}>
                        <Link
                          className={classNames(
                            'border border-gray-300 py-2 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700',
                            {
                              'bg-gray-100 text-gray-700': isActive,
                              'bg-white text-gray-500': !isActive
                            }
                          )}
                          to={`/students?page=${pageNumber}`}
                        >
                          {pageNumber}
                        </Link>
                      </li>
                    )
                  })}

                <li>
                  {page === totalPage ? (
                    <span className='rounded-r-lg border border-gray-300 bg-white py-2 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'>
                      Next
                    </span>
                  ) : (
                    <Link
                      className='rounded-r-lg border border-gray-300 bg-white py-2 px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
                      to={`/students?page=${page + 1}`}
                    >
                      Next
                    </Link>
                  )}
                </li>
              </ul>
            </nav>
          </div>
        </Fragment>
      )}
    </div>
  )
}
