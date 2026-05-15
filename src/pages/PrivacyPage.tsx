import { Link } from "react-router-dom"
import { Shield, ArrowLeft, CheckCircle, XCircle } from "lucide-react"

export function PrivacyPage() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <Shield className="h-5 w-5 text-purple-600" />
            </div>
            <h1 className="text-3xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-muted-foreground">
            Last updated: December 28, 2024
          </p>
        </div>

        {/* TL;DR Box */}
        <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">TL;DR - Privacy First</h3>
          <p className="text-purple-800 dark:text-purple-200">
            VentureVault is designed with privacy first. We collect minimal data, don't require accounts, and never sell your information.
          </p>
        </div>

        {/* Content */}
        <div className="prose dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">1. Introduction</h2>
            <p className="text-muted-foreground mb-4">
              Welcome to VentureVault ("we," "our," or "us"). We are committed to protecting
              your personal information and your right to privacy. This Privacy Policy explains how
              we collect, use, disclose, and safeguard your information when you use our mobile
              application and website (collectively, the "Service").
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">2. Information We Collect</h2>

            <h3 className="text-lg font-medium mb-3 mt-6">2.1 Information You Provide</h3>
            <p className="text-muted-foreground mb-4">
              VentureVault is designed to work without requiring an account. However, if you choose to contact us or use optional features, we may collect:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
              <li>Email address (only if you contact us or create an optional account)</li>
              <li>Feedback or support messages you send us</li>
              <li>Saved ideas and preferences (stored locally on your device)</li>
            </ul>

            <h3 className="text-lg font-medium mb-3 mt-6">2.2 Automatically Collected Information</h3>
            <p className="text-muted-foreground mb-4">
              When you use our Service, we may automatically collect limited technical information:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
              <li>Device type and operating system version</li>
              <li>App version</li>
              <li>General usage statistics (pages viewed, features used)</li>
              <li>Crash reports and error logs</li>
            </ul>

            <h3 className="text-lg font-medium mb-3 mt-6">2.3 Information We Do NOT Collect</h3>
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-4">
              <p className="text-green-800 dark:text-green-200 font-medium mb-3">We want to be clear about what we don't collect:</p>
              <ul className="space-y-2">
                {[
                  "Personal identification (name, address, phone)",
                  "Location data",
                  "Contacts or address book",
                  "Photos, files, or media",
                  "Financial or payment information",
                  "Browsing history outside our app"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-green-700 dark:text-green-300">
                    <XCircle className="h-4 w-4 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              We use the limited information we collect to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Provide, maintain, and improve our services</li>
              <li>Fix bugs and technical issues</li>
              <li>Respond to your support requests</li>
              <li>Analyze aggregate usage patterns (not individual behavior)</li>
              <li>Send important updates about the Service (if you opt in)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">4. Data Storage and Security</h2>
            <p className="text-muted-foreground mb-4">
              Your data is stored securely using industry-standard practices:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
              <li>All data transmission is encrypted using HTTPS/TLS</li>
              <li>We use secure cloud infrastructure (Vercel, Supabase)</li>
              <li>Access to data is restricted to essential personnel only</li>
              <li>We regularly review and update our security practices</li>
            </ul>

            <h3 className="text-lg font-medium mb-3 mt-6">4.1 Local Storage</h3>
            <p className="text-muted-foreground mb-4">
              The app stores certain data locally on your device for offline access:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Saved/bookmarked startup ideas</li>
              <li>App preferences and settings</li>
              <li>Cached content for offline viewing</li>
            </ul>
            <p className="text-muted-foreground mt-2">
              This data remains on your device and can be cleared by uninstalling the app.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">5. Third-Party Services</h2>
            <p className="text-muted-foreground mb-4">
              Our Service may use the following third-party services:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Service</th>
                    <th className="text-left py-3 px-4 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b">
                    <td className="py-3 px-4">Vercel</td>
                    <td className="py-3 px-4">Web hosting</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4">Supabase</td>
                    <td className="py-3 px-4">Backend services & authentication</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4">Google Gemini</td>
                    <td className="py-3 px-4">AI research features</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4">Google Play</td>
                    <td className="py-3 px-4">App distribution (Android)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">6. Data Sharing</h2>
            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4 mb-4">
              <p className="text-purple-800 dark:text-purple-200 font-semibold">
                We do NOT sell, trade, or rent your personal information to third parties.
              </p>
            </div>
            <p className="text-muted-foreground mb-4">
              We may share information only in these limited circumstances:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li><strong>With your consent:</strong> When you explicitly agree to sharing</li>
              <li><strong>Legal requirements:</strong> When required by law or valid legal process</li>
              <li><strong>Safety:</strong> To protect rights, safety, or property</li>
              <li><strong>Aggregated data:</strong> Non-personal, statistical data that cannot identify you</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">7. Your Rights and Choices</h2>
            <p className="text-muted-foreground mb-4">
              You have the following rights regarding your data:
            </p>
            <ul className="space-y-3">
              {[
                { right: "Access", desc: "Request a copy of any data we have about you" },
                { right: "Deletion", desc: "Request deletion of your data" },
                { right: "Correction", desc: "Request correction of inaccurate data" },
                { right: "Opt-out", desc: "Opt out of analytics collection" },
                { right: "Portability", desc: "Request your data in a portable format" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">
                    <strong>{item.right}:</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-4">
              To exercise these rights, contact us at{" "}
              <a href="mailto:privacy@venturevault.space" className="text-purple-600 hover:underline">
                privacy@venturevault.space
              </a>
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">8. Children's Privacy</h2>
            <p className="text-muted-foreground mb-4">
              Our Service is not directed to individuals under the age of 13. We do not knowingly
              collect personal information from children under 13. If you are a parent or guardian
              and believe your child has provided us with personal information, please contact us immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">9. International Users</h2>
            <p className="text-muted-foreground mb-4">
              If you are accessing our Service from outside the United States, please be aware
              that your information may be transferred to, stored, and processed in the United States
              or other countries where our service providers are located.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">10. California Privacy Rights (CCPA)</h2>
            <p className="text-muted-foreground mb-4">
              If you are a California resident, you have additional rights under the California Consumer Privacy Act:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Right to know what personal information is collected</li>
              <li>Right to know if personal information is sold or disclosed</li>
              <li>Right to say no to the sale of personal information</li>
              <li>Right to equal service and price</li>
            </ul>
            <p className="text-muted-foreground mt-2 italic">
              Note: We do not sell personal information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">11. European Privacy Rights (GDPR)</h2>
            <p className="text-muted-foreground mb-4">
              If you are in the European Economic Area (EEA), you have rights under the General Data Protection Regulation:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Right of access to your personal data</li>
              <li>Right to rectification of inaccurate data</li>
              <li>Right to erasure ("right to be forgotten")</li>
              <li>Right to restrict processing</li>
              <li>Right to data portability</li>
              <li>Right to object to processing</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">12. Changes to This Policy</h2>
            <p className="text-muted-foreground mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any
              changes by posting the new Privacy Policy on this page, updating the "Last updated" date,
              and sending an in-app notification for significant changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">13. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <p className="text-muted-foreground mb-2">
                <strong>Email:</strong>{" "}
                <a href="mailto:privacy@venturevault.space" className="text-purple-600 hover:underline">
                  privacy@venturevault.space
                </a>
              </p>
              <p className="text-muted-foreground">
                <strong>Website:</strong>{" "}
                <a href="https://venturevault.space" className="text-purple-600 hover:underline">
                  https://venturevault.space
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
