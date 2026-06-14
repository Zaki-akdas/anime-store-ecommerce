import { Eye, Keyboard, Volume2, Users } from 'lucide-react';

const Accessibility = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="w-8 h-8 text-accent-600" />
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white">
              Accessibility Statement
            </h1>
          </div>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            We are committed to making our website accessible to everyone, including people with disabilities.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          
          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Our Commitment
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              AnimeStore is committed to providing a website that is accessible to the widest possible audience, regardless of technology or ability. We are actively working to increase the accessibility and usability of our website and in doing so adhere to many of the available standards and guidelines.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Accessibility Features
            </h2>
            
            <div className="space-y-6">
              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Eye className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Visual Accessibility
                  </h3>
                </div>
                <ul className="text-neutral-700 dark:text-neutral-300 space-y-2">
                  <li>• High contrast color schemes</li>
                  <li>• Dark mode support for reduced eye strain</li>
                  <li>• Scalable text that can be enlarged up to 200%</li>
                  <li>• Alt text for all images</li>
                  <li>• Clear, readable fonts</li>
                </ul>
              </div>

              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Keyboard className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Keyboard Navigation
                  </h3>
                </div>
                <ul className="text-neutral-700 dark:text-neutral-300 space-y-2">
                  <li>• Full keyboard navigation support</li>
                  <li>• Logical tab order throughout the site</li>
                  <li>• Visible focus indicators</li>
                  <li>• Skip links for easy navigation</li>
                  <li>• Keyboard shortcuts for common actions</li>
                </ul>
              </div>

              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center space-x-3 mb-3">
                  <Volume2 className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Screen Reader Support
                  </h3>
                </div>
                <ul className="text-neutral-700 dark:text-neutral-300 space-y-2">
                  <li>• Semantic HTML structure</li>
                  <li>• ARIA labels and descriptions</li>
                  <li>• Proper heading hierarchy</li>
                  <li>• Form labels and error messages</li>
                  <li>• Alternative text for visual content</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Standards Compliance
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
              We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. These guidelines explain how to make web content more accessible for people with disabilities, and user friendly for everyone.
            </p>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Our website has been designed with accessibility in mind and includes features such as:
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 mt-4 space-y-2">
              <li>Consistent navigation structure</li>
              <li>Descriptive page titles and headings</li>
              <li>Clear and simple language</li>
              <li>Sufficient color contrast ratios</li>
              <li>Resizable text and images</li>
              <li>Compatible with assistive technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Assistive Technologies
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
              Our website is designed to be compatible with assistive technologies including:
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 space-y-2">
              <li>Screen readers (NVDA, JAWS, VoiceOver)</li>
              <li>Voice recognition software</li>
              <li>Keyboard-only navigation</li>
              <li>Switch navigation</li>
              <li>Magnification software</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Ongoing Improvements
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              We are continuously working to improve the accessibility of our website. We regularly review our content and features to ensure they meet accessibility standards and provide a positive user experience for all visitors.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-4">
              Feedback and Support
            </h2>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers or have suggestions for improvement, please don't hesitate to contact us. We are committed to providing a positive experience for all users.
            </p>
          </section>
        </div>

        {/* Contact Information */}
        <div className="mt-12 bg-gradient-to-r from-accent-50 to-anime-50 dark:from-neutral-800 dark:to-neutral-800 rounded-xl p-6 border border-accent-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Accessibility Support
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 mb-4">
            If you need assistance with accessibility features or encounter any barriers, please contact us:
          </p>
          <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            <p>Email: accessibility@animestore.com</p>
            <p>Phone: +1 (555) 123-4567</p>
            <p>We aim to respond to accessibility feedback within 24 hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accessibility;
