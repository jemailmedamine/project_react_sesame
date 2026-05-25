import { useState } from "react"
import { Link } from "react-router-dom"

export function TestEmail() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [response, setResponse] = useState<string>("")

  const sendTestEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setResponse("")

    // Simuler l'envoi d'un email de test
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Simuler une réponse
    const mockResponse = {
      success: true,
      message: `Email de test envoyé à ${email}`,
      details: {
        to: email,
        subject: "Test - Vérification de la configuration email",
        sentAt: new Date().toISOString(),
        status: "delivered",
      },
    }

    setResponse(JSON.stringify(mockResponse, null, 2))
    setStatus("success")
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-2xl">L</span>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Test d&apos;envoi d&apos;email
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Vérifiez que votre configuration email fonctionne correctement
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form onSubmit={sendTestEmail} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Adresse email de destination
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="test@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Envoi en cours..." : "Envoyer un email de test"}
            </button>
          </form>

          {response && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Réponse du serveur:
              </h3>
              <pre className="bg-gray-100 p-4 rounded-lg text-xs overflow-x-auto">
                {response}
              </pre>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}