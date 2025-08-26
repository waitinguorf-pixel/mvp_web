import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RegistrationProps } from "./types";

export function PasswordCreationLeft() {
  return (
    <div className="text-white text-left space-y-10">
      <h1 className="text-5xl sm:text-6xl font-medium tracking-tight">
        ¡Estás a un paso de
        <span className="text-sky-400"> comenzar!</span>
      </h1>
      <p className="text-sm sm:text-md lg:text-lg text-slate-400">
        Solo necesitas crear una contraseña segura para completar tu registro y empezar a aprovechar todas las herramientas que DriveHub tiene para ti.
      </p>
      <div className="w-full relative">
        {/* Fondo difuminado */}
        <img
          src="/src/assets/password-creation.png"
          alt="Ilustración fondo difuminado"
          className="absolute inset-8 w-full h-full object-cover filter blur-md opacity-15"
          aria-hidden="true" // Ocultar de lectores de pantalla
        />
        {/* Imagen original */}
        <img
          src="/src/assets/password-creation.png"
          alt="Ilustración de creación de contraseña"
          className="w-full h-full object-cover filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)] mx-auto"
        />
      </div>
    </div>
  );
}


export function PasswordCreationRight({ formData, updateFormData, updateCurrentStep }: RegistrationProps) {
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.")
    } else if (formData.password !== confirmPassword) {
      setError("Las contraseñas no coinciden.")
    } else {
      // Here you would typically send the password to your backend
      alert("¡Registro completado con éxito!")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="password">Contraseña</Label>
        <Input
          id="password"
          type="password"
          value={formData.password}
          onChange={(e) => {
            updateFormData({ password: e.target.value })
            setError("")
          }}
          placeholder="Ingrese su nueva contraseña"
          className={error ? "border-red-500" : ""}
        />
      </div>
      <div>
        <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
        <Input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value)
            setError("")
          }}
          placeholder="Confirme su nueva contraseña"
          className={error ? "border-red-500" : ""}
        />
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <p className="text-sm text-gray-500">La contraseña debe tener al menos 8 caracteres.</p>
      <div className="flex justify-between">
        <Button type="button"  variant="outline">
          Anterior
        </Button>
        <Button type="submit">Finalizar Registro</Button>
      </div>
    </form>
  )
}

