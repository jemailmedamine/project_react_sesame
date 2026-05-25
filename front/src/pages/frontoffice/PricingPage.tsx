import { Link } from "react-router-dom"

const plans = [
  {
    name: "Starter",
    price: 9.99,
    period: "mois",
    description: "Parfait pour les freelancers et petites entreprises",
    features: [
      "Jusqu'à 10 clients",
      "50 commandes / mois",
      "Rapports basiques",
      "Support par email",
      "1 utilisateur",
    ],
    cta: "Commencer",
    popular: false,
  },
  {
    name: "Professionnel",
    price: 29.99,
    period: "mois",
    description: "Pour les entreprises en croissance",
    features: [
      "Clients illimités",
      "500 commandes / mois",
      "Rapports avancés",
      "Support prioritaire",
      "5 utilisateurs",
      "API access",
    ],
    cta: "Commencer",
    popular: true,
  },
  {
    name: "Entreprise",
    price: 99.99,
    period: "mois",
    description: "Solution complète pour les grandes entreprises",
    features: [
      "Tout de Professionnel",
      "Commandes illimitées",
      "Rapports personnalisés",
      "Support dédié 24/7",
      "Utilisateurs illimités",
      "Intégrations personnalisées",
      "SSO & SLA",
    ],
    cta: "Contacter les ventes",
    popular: false,
  },
]

export function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="font-bold text-xl text-gray-900">Logo</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-600 hover:text-gray-900 transition-colors">Connexion</Link>
              <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Commencer
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tarifs simples et transparents
          </h1>
          <p className="text-xl text-gray-600">
            Choisissez le plan qui correspond à vos besoins. Aucun frais caché.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl ${
                  plan.popular
                    ? "border-2 border-blue-600 shadow-xl scale-105"
                    : "border border-gray-200 shadow-sm"
                } p-8`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                    Le plus populaire
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="text-gray-500 mt-2">{plan.description}</p>
                </div>
                <div className="text-center mb-6">
                  <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 ml-1">€ / {plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    plan.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Questions fréquentes
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Puis-je changer de plan à tout moment?",
                a: "Oui, vous pouvez升级 ou降级 votre plan à tout moment. Les changements prendront effet à la prochaine période de facturation.",
              },
              {
                q: "Y a-t-il un essai gratuit?",
                a: "Oui, tous nos plans incluent un essai gratuit de 14 jours. Vous pouvez annuler à tout moment sans frais.",
              },
              {
                q: "Quels modes de paiement acceptez-vous?",
                a: "Nous acceptons les cartes de crédit (Visa, Mastercard, American Express) et les virements bancaires.",
              },
              {
                q: "Comment fonctionne le support?",
                a: "Le support par email est disponible pour tous les plans. Les plans Professionnel et Entreprise incluent un support prioritaire.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à démarrer?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Commencez votre essai gratuit aujourd&apos;hui. Aucune carte de crédit requise.
          </p>
          <Link to="/register" className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors text-lg font-medium">
            Créer un compte gratuit
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">&copy; 2024 Logo. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}