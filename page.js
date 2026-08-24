export default function TermsPage() {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-primary-400 font-medium mb-3">Silent Store rules</p>
          <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-gray-400">Please read these rules before using Silent Store or purchasing a product.</p>
        </div>

        <div className="space-y-6">
          <section className="card p-6"><h2 className="text-xl font-bold text-white mb-3">1. Using the store</h2><p className="text-gray-400 leading-7">You must provide accurate account and checkout information, keep your account secure, and use Silent Store only for lawful purposes. Do not attempt to disrupt the service, bypass access controls, or abuse support channels.</p></section>
          <section className="card p-6"><h2 className="text-xl font-bold text-white mb-3">2. Digital purchases</h2><p className="text-gray-400 leading-7">Products are digital goods or services. Review the description, requirements, delivery method, and product-specific refund terms before paying. You are responsible for providing correct service details and contact information.</p></section>
          <section className="card p-6"><h2 className="text-xl font-bold text-white mb-3">3. Delivery and access</h2><p className="text-gray-400 leading-7">Instant items are delivered to the order page after payment processing. Manual services are completed within the estimate shown on the product page. Do not share product keys or account access publicly.</p></section>
          <section className="card p-6"><h2 className="text-xl font-bold text-white mb-3">4. Payments and chargebacks</h2><p className="text-gray-400 leading-7">Payments are processed through the payment method shown at checkout. Contact support before opening a payment dispute so we can investigate delivery issues. Fraudulent activity or abusive chargebacks may result in account restrictions.</p></section>
          <section className="card p-6"><h2 className="text-xl font-bold text-white mb-3">5. Support and communication</h2><p className="text-gray-400 leading-7">Join our Discord community at discord.gg/Stst for order support and updates. When contacting support, include your order number and relevant details. We may decline requests that violate these rules.</p></section>
          <section className="card p-6"><h2 className="text-xl font-bold text-white mb-3">6. Changes</h2><p className="text-gray-400 leading-7">We may update products, delivery estimates, or these terms as the store changes. The terms visible at the time of purchase apply to that purchase unless the law requires otherwise.</p></section>
        </div>
      </div>
    </div>
  );
}
