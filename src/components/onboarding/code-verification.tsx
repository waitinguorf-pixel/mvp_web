import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RegistrationProps } from "./types";

export function CodeVerificationLeft() {
  return (
    <div className="text-white text-left space-y-10">
      <h1 className="text-5xl sm:text-6xl font-medium tracking-tight">
        Tu seguridad es nuestra
        <span className="text-sky-400"> prioridad</span>
      </h1>
      <p className="text-sm sm:text-md lg:text-lg text-slate-400">
        La verificación de tu correo es un proceso rápido y esencial para mantener tu cuenta segura. Si no encuentras el correo, revisa tu carpeta de spam o intenta reenviar el código.
      </p>
      <p className="text-sm sm:text-md lg:text-lg text-slate-400">
        Estamos comprometidos con proteger tus datos y utilizamos las últimas tecnologías de seguridad para garantizar tu tranquilidad en cada paso.
      </p>
      <div className="w-full relative">
        {/* Fondo difuminado */}
        <img
          src="/src/assets/verification-code.png"
          alt="Ilustración"
          className="absolute inset-2 w-4/5 h-4/5 object-cover filter blur-md opacity-15 "
          aria-hidden="true"
        />
        {/* Imagen original */}
        <img
          src="/src/assets/verification-code.png"
          alt="Ilustración"
          className="w-4/5 h-4/5 object-cover filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)] mx-auto"
        />
      </div>
    </div>
  );
}


export function CodeVerificationRight({
  formData,
  updateFormData,
updateCurrentStep
}: RegistrationProps) {
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.verification_id === 6) {
      // Here you would typically validate the code with your backend
  
    } else {
      setError("Por favor, ingrese un código de 6 dígitos.")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="verificationCode">Código de Verificación</Label>
        <Input
          id="verificationCode"
          type="number"
          value={formData.verification_id}
          onChange={(e) => {
            const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 6)
            updateFormData({ verification_id: Number(value) })
            setError("")
          }}
          placeholder="Ingrese el código de 6 dígitos"
          className={error ? "border-red-500" : ""}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
      <p className="text-sm text-gray-500">
        Se ha enviado un código de verificación a su correo electrónico. Por favor, ingréselo aquí.
      </p>
      <div className="flex justify-between">
        <Button type="button"  variant="outline">
          Anterior
        </Button>
        <Button type="submit">Verificar</Button>
      </div>
    </form>
  )
}

