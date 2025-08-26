import { OnboardingID } from "@/components/onboarding/types"

export const tiers_plans = [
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

export const onboarding_steps = [
    {
        id: OnboardingID.REGISTER_COMPANY,
        title: "Registro de la empresa",
        description: "Ingresa la información de tu escuela de manejo.",
        order: 1
    },
    {
        id: OnboardingID.PLAN_SELECTION,
        title: "Selección de plan",
        description: "Elige el plan que mejor se adapte a tus necesidades",
        order: 2
    },
    {
        id: OnboardingID.ACCOUNT_VERIFICATION,
        title: "Verificación",
        description: "Verifica tu correo electrónico",
        order: 3
    },
    {
        id: OnboardingID.PASSWORD_CREATION,
        title: "Crear contraseña",
        description: "Establece tu contraseña para comenzar",
        order: 4
    },
]