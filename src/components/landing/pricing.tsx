import { motion, AnimatePresence } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { calculateSavings } from "@/lib/general"

const tiers = [
    {
        name: "Gratis",
        icon: "/src/assets/free-tier.png",
        priceMonthly: 0,
        priceYearly: 0,
        description: "Héchale un vistazo a lo que tenemos para tí",
        features: ["1 sede", "Hasta 5 alumnos activos al mes", "Gestión de horarios básica", "Soporte por email"],
    },
    {
        name: "Básico",
        icon: "/src/assets/starter-tier.png",
        priceMonthly: 89,
        priceYearly: 910,
        description: "Ideal para pequeñas escuelas de manejo",
        features: ["1 sede", "Hasta 15 alumnos activos al mes", "Gestión de horarios básica", "Soporte por email"],
    },
    {
        name: "Profesional",
        icon: "/src/assets/basic-tier.png",
        priceMonthly: 139,
        priceYearly: 1250,
        isPopular: true,
        description: "Perfecto para escuelas en crecimiento",
        features: [
            "Múltiples sedes",
            "Hasta 40 alumnos activos al mes",
            "Gestión de horarios avanzada",
            "Recordatorios SMS",
            "Soporte prioritario",
        ],
    },
    {
        name: "Empresarial",
        icon: "/src/assets/premium-tier.png",
        priceMonthly: 269,
        priceYearly: 2250,
        description: "Para grandes escuelas con necesidades avanzadas",
        features: [
            "Múltiples sedes",
            "Alumnos ilimitados",
            "Gestión de horarios avanzada",
            "Recordatorios SMS",
            "Mensajes masivos",
            "Reportes y dashboard",
            "Soporte 24/7",
        ],
    },
]

export function Pricing() {

    const [isYearly, setIsYearly] = useState(false)

    return (
        <section className="py-10 md:py-32 bg-ibelick -scroll-mt-5" id="pricing">
            <div className="px-5">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Elige el plan que funcione 🛒 para ti.</h2>
                        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed">
                            Estás a un paso de optimizar la gestión de tu escuela de manejo
                        </p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Label htmlFor="billing" className="text-lg">
                            Mensual
                        </Label>
                        <Switch id="billing" checked={isYearly} onCheckedChange={setIsYearly} size={"lg"} />
                        <Label htmlFor="billing" className="text-lg">
                            Anual
                        </Label>
                    </div>
                </div>
                <div className="mx-auto grid max-w-screen-2xl gap-14 pt-8 lg:grid-cols-4 md:grid-cols-2 grid-cols-1">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className={cn(
                                "relative flex flex-col rounded-2xl border bg-white p-6 shadow-lg hover:shadow-slate-300 mx-10 md:mx-0",
                                tier.isPopular && "border-blue-600 shadow-blue-200",
                            )}
                        >
                            {tier.isPopular && (
                                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600">MÁS POPULAR</Badge>
                            )}
                            <div className="flex flex-col space-y-6">
                                <div className="space-y-4">
                                    <div className="mx-auto h-20 w-20 rounded-full bg-gray-100 p-3">
                                        <img
                                            src={tier.icon || "/placeholder.svg"}
                                            alt={`Ícono ${tier.name}`}
                                            className="h-full w-full object-contain scale-150"
                                        />
                                    </div>
                                    <h3 className="text-center text-xl font-bold">{tier.name}</h3>
                                    <p className="text-center text-sm text-gray-500 min-h-10">{tier.description}</p>
                                    <div className="text-center">
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={isYearly ? "yearly" : "monthly"}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -20 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <span className="text-4xl font-bold">S/{isYearly ? tier.priceYearly : tier.priceMonthly}</span>
                                                <span className="text-sm text-gray-500">{isYearly ? "/año" : "/mes"}</span>
                                            </motion.div>
                                        </AnimatePresence>
                                        <motion.div layout className="mt-3 text-xs text-gray-500">
                                            Facturado {isYearly ? "anualmente" : "mensualmente"}
                                        </motion.div>
                                    </div>
                                </div>
                                <Button className={cn("w-full", tier.isPopular ? "bg-blue-600 hover:bg-blue-700" : "")}>
                                    Comenzar ahora
                                </Button>
                                <ul className="space-y-3 mx-auto">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-center space-x-3 text-sm">
                                            <Check className="h-5 w-5 flex-shrink-0 text-green-500" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {tier.priceYearly > 0 && isYearly && (
                                <Badge className="bg-purple-500 absolute -bottom-3 left-1/2 -translate-x-1/2">
                                    AHORRA {calculateSavings(tier.priceMonthly, tier.priceYearly).porcentajeAhorro} %
                                </Badge>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

