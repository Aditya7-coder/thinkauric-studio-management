// import Link from "next/link";

// export default function HomePage() {
//   return (
//     <main className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-8 rounded-lg shadow-md w-96 text-center">
//         <h1 className="text-2xl font-semibold mb-4 tracking-tight">
//           Thinkauric Platform
//         </h1>

//         <p className="text-gray-600 mb-6">
//           Welcome. Please sign in or create an account.
//         </p>

//         <div className="flex gap-4 justify-center">
//           <Link
//             href="/login"
//             className="px-4 py-2 rounded bg-black text-white"
//           >
//             Login
//           </Link>

//           <Link
//             href="/register"
//             className="px-4 py-2 rounded border"
//           >
//             Register
//           </Link>
//         </div>
//       </div>
//     </main>
//   );
// }





import Link from "next/link";
import { Dumbbell, Users, Calendar, Shield } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Navigation Bar */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Dumbbell className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">Thinkauric</span>
            <span className="text-blue-400 font-medium">Studio</span>
          </div>
          <Link
            href="/login"
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-all duration-200"
          >
            Admin Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600/20 rounded-full mb-6">
            <Shield className="h-8 w-8 text-blue-400" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Studio <span className="text-blue-400">Management</span> Platform
          </h1>

          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Professional tools for managing memberships, class schedules,
            trainer assignments, and studio operations—all in one secure platform.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <div className="inline-flex p-3 bg-blue-600/20 rounded-lg mb-4">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Member Management</h3>
              <p className="text-gray-400 text-sm">
                Track memberships, attendance, and member profiles
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <div className="inline-flex p-3 bg-blue-600/20 rounded-lg mb-4">
                <Calendar className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Class Scheduling</h3>
              <p className="text-gray-400 text-sm">
                Schedule classes, manage bookings, and trainer assignments
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
              <div className="inline-flex p-3 bg-blue-600/20 rounded-lg mb-4">
                <Shield className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Secure Access</h3>
              <p className="text-gray-400 text-sm">
                Role-based access control for staff, trainers, and admin
              </p>
            </div>
          </div>

          {/* Auth Options */}
          <div className="max-w-md mx-auto">
            <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700">
              <h2 className="text-2xl font-semibold mb-2">Access Platform</h2>
              <p className="text-gray-400 mb-6">
                Authorized personnel only
              </p>

              <div className="space-y-4">
                <Link
                  href="/login"
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02]"
                >
                  <Shield className="h-5 w-5" />
                  Staff & Trainer Login
                </Link>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-800 text-gray-400">
                      For Studio Members
                    </span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-gray-400 mb-4">
                    Members: Access your portal via the mobile app
                  </p>
                  <Link
                    href="/member-request"
                    className="inline-block py-2 px-6 border border-gray-600 hover:border-gray-500 rounded-lg font-medium transition-colors duration-200"
                  >
                    Request Member Access
                  </Link>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-700">
                <p className="text-sm text-gray-500">
                  Need help? Contact your studio administrator
                </p>
                <p className="text-sm text-blue-400">
                  admin@thinkauric-studio.com
                </p>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-12 text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Thinkauric Studio Management System</p>
            <p className="mt-1">Version 2.0 • Restricted Access</p>
          </div>
        </div>
      </div>
    </main>
  );
}