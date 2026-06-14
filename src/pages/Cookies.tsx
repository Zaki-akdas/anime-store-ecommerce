import { Cookie, Settings, Shield, Info } from 'lucide-react';

const Cookies = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <Cookie className="w-8 h-8 text-accent-600" />
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
              Cookie Policy
            </h1>
          </div>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Learn about how we use cookies and similar technologies on our website.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          
          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              What Are Cookies?
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and enabling certain functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Types of Cookies We Use
            </h2>
            
            <div className="space-y-6">
              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Shield className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Essential Cookies
                  </h3>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  These cookies are necessary for the website to function properly. They enable basic features like page navigation, access to secure areas, and shopping cart functionality. The website cannot function properly without these cookies.
                </p>
              </div>

              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Settings className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Functional Cookies
                  </h3>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  These cookies enable enhanced functionality and personalization, such as remembering your preferences (language, region, dark mode settings) and providing enhanced features.
                </p>
              </div>

              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Info className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Analytics Cookies
                  </h3>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  These cookies help us understand how visitors use our website by collecting anonymous information about page views, user interactions, and website performance. This helps us improve our services.
                </p>
              </div>

              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Cookie className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Marketing Cookies
                  </h3>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  These cookies track your browsing activity to show you relevant advertisements and measure the effectiveness of our marketing campaigns. They may be set by third-party advertising networks.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              How We Use Cookies
            </h2>
            <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
              <p>We use cookies for various purposes including:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Keeping you logged in during your visit</li>
                <li>Remembering your shopping cart contents</li>
                <li>Storing your preferences (language, currency, theme)</li>
                <li>Providing personalized content and recommendations</li>
                <li>Analyzing website traffic and user behavior</li>
                <li>Improving website security and preventing fraud</li>
                <li>Delivering relevant advertisements</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Managing Your Cookie Preferences
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
              You can control and manage cookies in several ways:
            </p>
            <div className="text-neutral-700 dark:text-neutral-300 space-y-4">
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">Browser Settings</h4>
                <p>Most web browsers allow you to control cookies through their settings. You can:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Block all cookies</li>
                  <li>Accept only first-party cookies</li>
                  <li>Delete existing cookies</li>
                  <li>Set preferences for specific websites</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">Cookie Banner</h4>
                <p>When you first visit our website, you'll see a cookie banner where you can accept or customize your cookie preferences.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Third-Party Cookies
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Some cookies on our website are set by third-party services we use, such as analytics providers, advertising networks, and social media platforms. These third parties may use cookies to track your activity across different websites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Changes to This Policy
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              We may update this Cookie Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any significant changes by posting the updated policy on our website.
            </p>
          </section>
        </div>

        {/* Contact Information */}
        <div className="mt-12 bg-gradient-to-r from-accent-50 to-anime-50 dark:from-neutral-800 dark:to-neutral-800 rounded-xl p-6 border border-accent-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Questions About Cookies?
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 mb-4">
            If you have any questions about our use of cookies, please contact us:
          </p>
          <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            <p>Email: privacy@animestore.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cookies;
