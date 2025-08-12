import Link from 'next/link'
import CoachRegisterForm from '@/components/auth/CoachRegisterForm'

export default function CoachRegisterPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Cricket Management System
          </h1>
          <h2 className="text-lg text-gray-600">
            Create Coach Account
          </h2>
          <p className="mt-2 text-gray-500 text-sm">
            Manage your cricket team and track athlete performance
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 border border-gray-200 rounded-lg sm:px-10">
          <CoachRegisterForm />
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Sign in here
              </Link>
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Are you an athlete?{' '}
              <Link
                href="/register/athlete"
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Register as Athlete
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
