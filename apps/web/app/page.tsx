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





// import Link from "next/link";
// import { Dumbbell, Users, Calendar, Shield } from "lucide-react";

// export default function HomePage() {
//   return (
//     <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
//       {/* Navigation Bar */}
//       <nav className="container mx-auto px-6 py-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-2">
//             <div className="p-2 bg-blue-600 rounded-lg">
//               <Dumbbell className="h-6 w-6" />
//             </div>
//             <span className="text-xl font-bold tracking-tight">Thinkauric</span>
//             <span className="text-blue-400 font-medium">Studio</span>
//           </div>
//           <Link
//             href="/login"
//             className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-all duration-200"
//           >
//             Admin Login
//           </Link>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <div className="container mx-auto px-6 py-16">
//         <div className="max-w-4xl mx-auto text-center">
//           <div className="inline-flex items-center justify-center p-3 bg-blue-600/20 rounded-full mb-6">
//             <Shield className="h-8 w-8 text-blue-400" />
//           </div>

//           <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
//             Studio <span className="text-blue-400">Management</span> Platform
//           </h1>

//           <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
//             Professional tools for managing memberships, class schedules,
//             trainer assignments, and studio operations—all in one secure platform.
//           </p>

//           {/* Features Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
//             <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
//               <div className="inline-flex p-3 bg-blue-600/20 rounded-lg mb-4">
//                 <Users className="h-6 w-6 text-blue-400" />
//               </div>
//               <h3 className="text-lg font-semibold mb-2">Member Management</h3>
//               <p className="text-gray-400 text-sm">
//                 Track memberships, attendance, and member profiles
//               </p>
//             </div>

//             <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
//               <div className="inline-flex p-3 bg-blue-600/20 rounded-lg mb-4">
//                 <Calendar className="h-6 w-6 text-blue-400" />
//               </div>
//               <h3 className="text-lg font-semibold mb-2">Class Scheduling</h3>
//               <p className="text-gray-400 text-sm">
//                 Schedule classes, manage bookings, and trainer assignments
//               </p>
//             </div>

//             <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700">
//               <div className="inline-flex p-3 bg-blue-600/20 rounded-lg mb-4">
//                 <Shield className="h-6 w-6 text-blue-400" />
//               </div>
//               <h3 className="text-lg font-semibold mb-2">Secure Access</h3>
//               <p className="text-gray-400 text-sm">
//                 Role-based access control for staff, trainers, and admin
//               </p>
//             </div>
//           </div>

//           {/* Auth Options */}
//           <div className="max-w-md mx-auto">
//             <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700">
//               <h2 className="text-2xl font-semibold mb-2">Access Platform</h2>
//               <p className="text-gray-400 mb-6">
//                 Authorized personnel only
//               </p>

//               <div className="space-y-4">
//                 <Link
//                   href="/login"
//                   className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02]"
//                 >
//                   <Shield className="h-5 w-5" />
//                   Staff & Trainer Login
//                 </Link>

//                 <div className="relative my-6">
//                   <div className="absolute inset-0 flex items-center">
//                     <div className="w-full border-t border-gray-700"></div>
//                   </div>
//                   <div className="relative flex justify-center text-sm">
//                     <span className="px-2 bg-gray-800 text-gray-400">
//                       For Studio Members
//                     </span>
//                   </div>
//                 </div>

//                 <div className="text-center">
//                   <p className="text-gray-400 mb-4">
//                     Members: Access your portal via the mobile app
//                   </p>
//                   <Link
//                     href="/member-request"
//                     className="inline-block py-2 px-6 border border-gray-600 hover:border-gray-500 rounded-lg font-medium transition-colors duration-200"
//                   >
//                     Request Member Access
//                   </Link>
//                 </div>
//               </div>

//               <div className="mt-8 pt-6 border-t border-gray-700">
//                 <p className="text-sm text-gray-500">
//                   Need help? Contact your studio administrator
//                 </p>
//                 <p className="text-sm text-blue-400">
//                   admin@thinkauric-studio.com
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Footer Note */}
//           <div className="mt-12 text-gray-500 text-sm">
//             <p>© {new Date().getFullYear()} Thinkauric Studio Management System</p>
//             <p className="mt-1">Version 2.0 • Restricted Access</p>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }






import Link from "next/link";
import { Dumbbell, Calendar, CreditCard, Users, Shield, ChevronRight, Star, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Navigation */}
      <nav className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Dumbbell className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Thinkauric
              </span>
              <span className="text-blue-400 text-xs font-medium">
                Studio Management
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Complete Studio Management
            <span className="text-blue-400 block mt-2">for Modern Gyms</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Manage members, classes, payments, and staff all in one place.
            The all-in-one platform for fitness studios.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors inline-flex items-center justify-center"
            >
              Start Free Trial
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="#features"
              className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors"
            >
              Learn More
            </Link>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything You Need to Run Your Studio
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Powerful features that streamline operations and help you grow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="p-3 bg-blue-600/20 rounded-lg w-fit mb-4">
              <Users className="h-6 w-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Member Management</h3>
            <p className="text-gray-400">
              Track members, manage profiles, and monitor attendance all in one place.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="p-3 bg-purple-600/20 rounded-lg w-fit mb-4">
              <Calendar className="h-6 w-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Class Scheduling</h3>
            <p className="text-gray-400">
              Create recurring classes, assign trainers, and let members book online.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="p-3 bg-green-600/20 rounded-lg w-fit mb-4">
              <CreditCard className="h-6 w-6 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Payment Processing</h3>
            <p className="text-gray-400">
              Secure payments with Authorize.net, automated billing, and invoices.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="p-3 bg-amber-600/20 rounded-lg w-fit mb-4">
              <Shield className="h-6 w-6 text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Role-Based Access</h3>
            <p className="text-gray-400">
              Admin, manager, trainer, and member roles with custom permissions.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="p-3 bg-red-600/20 rounded-lg w-fit mb-4">
              <Star className="h-6 w-6 text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Custom Signup Forms</h3>
            <p className="text-gray-400">
              Create branded signup forms with waivers and QR codes for marketing.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="p-3 bg-indigo-600/20 rounded-lg w-fit mb-4">
              <Users className="h-6 w-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Trainer Portal</h3>
            <p className="text-gray-400">
              Trainers can view schedules, manage clients, and track attendance.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 sm:px-6 py-16 md:py-24 bg-gray-900/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get Started in Minutes
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Simple setup, powerful results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Create Account</h3>
            <p className="text-gray-400">Sign up for free and set up your studio profile</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Add Your Staff</h3>
            <p className="text-gray-400">Invite trainers and managers to your team</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Start Growing</h3>
            <p className="text-gray-400">Create classes, manage members, and accept payments</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose the plan that fits your studio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Basic Plan */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-2">Basic</h3>
            <div className="mb-4">
              <span className="text-3xl font-bold text-white">$49</span>
              <span className="text-gray-400">/month</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Up to 100 members
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Basic class scheduling
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Payment processing
              </li>
            </ul>
            <Link
              href="/register"
              className="block w-full text-center bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6 rounded-xl border border-blue-700 transform scale-105">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                Most Popular
              </span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Pro</h3>
            <div className="mb-4">
              <span className="text-3xl font-bold text-white">$99</span>
              <span className="text-gray-400">/month</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Unlimited members
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Advanced class scheduling
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Trainer portal
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Custom signup forms
              </li>
            </ul>
            <Link
              href="/register"
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-2">Enterprise</h3>
            <div className="mb-4">
              <span className="text-3xl font-bold text-white">Custom</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Multi-location support
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Dedicated account manager
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Custom integrations
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <CheckCircle className="h-4 w-4 text-green-400" />
                Priority support
              </li>
            </ul>
            <Link
              href="/contact"
              className="block w-full text-center bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 sm:px-6 py-16 md:py-24 bg-gray-900/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Got questions? We've got answers
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-gray-800/30 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">Can I switch plans later?</h3>
            <p className="text-gray-400">Yes, you can upgrade or downgrade your plan at any time.</p>
          </div>
          <div className="bg-gray-800/30 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">Is there a setup fee?</h3>
            <p className="text-gray-400">No, we don't charge any setup fees. Just the monthly subscription.</p>
          </div>
          <div className="bg-gray-800/30 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">What payment methods do you accept?</h3>
            <p className="text-gray-400">We accept all major credit cards and process payments securely through Authorize.net.</p>
          </div>
          <div className="bg-gray-800/30 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-gray-400">Absolutely. You can cancel your subscription at any time with no hidden fees.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl border border-blue-700/30 p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Studio?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of fitness studios using Thinkauric to streamline their operations.
          </p>
          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors inline-flex items-center"
          >
            Start Your Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <p className="text-sm text-gray-400 mt-4">No credit card required • 14-day free trial</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 sm:px-6 py-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-600/20 rounded-lg">
              <Dumbbell className="h-5 w-5 text-blue-400" />
            </div>
            <span className="text-white font-bold">Thinkauric</span>
          </div>
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} Thinkauric Studio Management. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-400">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-400">
              Terms
            </Link>
            <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-400">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}