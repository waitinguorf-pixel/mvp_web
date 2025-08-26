import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { tiers_plans } from "@/lib/hard-data"
import { cn } from "@/lib/utils"
import { RegistrationProps } from "./types"

export function PlanSelectionLeft() {
    return (
        <div className="text-white text-left space-y-10">
            <h1 className="text-5xl sm:text-6xl font-medium tracking-tight">
                Planes diseñados para tu
                <span className="text-sky-400"> crecimiento</span>
            </h1>
            <p className="text-sm sm:text-md lg:text-lg text-slate-400">
                Encuentra el plan perfecto para tu escuela de manejo, sin importar su tamaño. Nuestros planes están diseñados para ajustarse a tus necesidades y ayudarte a optimizar tus operaciones.
            </p>
            <p className="text-sm sm:text-md lg:text-lg text-slate-400">
                Todas las transacciones están respaldadas por <strong className="text-sky-400"><a href="https://stripe.com/es">Stripe</a></strong>, una plataforma de pagos reconocida internacionalmente por su seguridad y confiabilidad. Tus datos estarán protegidos bajo los más altos estándares de seguridad.
            </p>
            <p className="text-sm sm:text-md lg:text-lg text-slate-400">
                Únete a cientos de escuelas que ya están simplificando su gestión con nuestra plataforma.
            </p>
        </div>
    );
}


export function PlanSelectionRight({ formData, updateFormData, updateCurrentStep }: RegistrationProps) {

    const [isYearly, setIsYearly] = useState(false)
    const [expandedTier, setExpandedTier] = useState<string | null>(null)

    const handleSelectPlan = (planName: string) => {
        
    }

    return (
        <div className="w-full flex flex-col justify-center items-center">
            {/* Toggle Plan */}
            <div className="flex justify-center mb-8">
                <div className=" p-1.5 rounded-full flex gap-2">
                    <Button
                        variant={isYearly ? "outline" : "default"}
                        onClick={() => setIsYearly(false)}
                        className="rounded-full px-6"
                    >
                        Mensual
                    </Button>
                    <Button
                        variant={isYearly ? "default" : "outline"}
                        onClick={() => setIsYearly(true)}
                        className="rounded-full px-6"
                    >
                        Anual
                    </Button>
                </div>
            </div>
            {/* Cards Plan */}
            <div className="space-y-3">
                {tiers_plans.map((tier, index) => (
                    <motion.div
                        key={tier.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={cn(
                            "group relative overflow-hidden rounded-xl border bg-white transition-all duration-300",
                            tier.isPopular ? "border-blue-600" : "border-gray-100",
                            expandedTier === tier.name ? "shadow-lg" : "hover:border-gray-200",
                        )}
                    >
                        <div
                            onClick={() => setExpandedTier(expandedTier === tier.name ? null : tier.name)}
                            className="cursor-pointer"
                        >
                            <div className="flex items-center justify-between p-4">
                                {/* Left side - Icon and Info */}
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-full bg-blue-50 p-2 flex items-center justify-center">
                                        <img
                                            src={tier.icon || "/placeholder.svg"}
                                            alt={`Ícono ${tier.name}`}
                                            className="h-8 w-8 object-contain"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold text-gray-900">{tier.name}</h3>
                                            {tier.isPopular && (
                                                <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                                                    Popular
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-500">{tier.description}</p>
                                    </div>
                                </div>

                                {/* Right side - Price and Arrow */}
                                <div className="flex items-center gap-4">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={isYearly ? "yearly" : "monthly"}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            transition={{ duration: 0.2 }}
                                            className="text-right"
                                        >
                                            <div className="flex items-baseline justify-end gap-1">
                                                <span className="text-2xl font-bold text-gray-900">
                                                    S/{isYearly ? tier.priceYearly : tier.priceMonthly}
                                                </span>
                                                <span className="text-sm text-gray-500">/{isYearly ? "año" : "mes"}</span>
                                            </div>
                                            <div className="text-xs text-gray-500">Facturado {isYearly ? "anualmente" : "mensualmente"}</div>
                                        </motion.div>
                                    </AnimatePresence>
                                    <ChevronDown
                                        className={cn(
                                            "h-5 w-5 text-gray-400 transition-transform duration-200",
                                            expandedTier === tier.name && "rotate-180",
                                        )}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Expanded Features */}
                        <AnimatePresence>
                            {expandedTier === tier.name && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden border-t border-gray-100"
                                >
                                    <div className="p-4 bg-gray-50">
                                        <div className="grid gap-3 md:grid-cols-2">
                                            {tier.features.map((feature) => (
                                                <div key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                                                    <svg className="h-4 w-4 flex-shrink-0 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                    <span>{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <Button
                                            className={cn(
                                                "mt-4 w-full",
                                                tier.isPopular ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-900 hover:bg-gray-800",
                                            )}
                                            onClick={() => handleSelectPlan(tier.name)}
                                        >
                                            Seleccionar plan
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>
            <div className="flex justify-between mt-8 gap-10">
                <Button  variant="outline">
                    Anterior
                </Button>
                <Button  disabled={!formData.plan_id}>
                    Siguiente
                </Button>
            </div>
        </div>
    )
}

