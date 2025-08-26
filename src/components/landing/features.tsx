import { Calendar, Users, Bell, BarChart } from "lucide-react"

const features = [
    {
        name: "Gestión de horarios",
        description: "Programa y administra fácilmente las clases y horarios de tus alumnos y profesores.",
        icon: Calendar,
    },
    {
        name: "Múltiples sedes",
        description: "Gestiona varias ubicaciones de tu escuela de manejo desde una sola plataforma.",
        icon: Users,
    },
    {
        name: "Recordatorios SMS",
        description: "Envía recordatorios automáticos a tus alumnos para reducir las faltas a clase.",
        icon: Bell,
    },
    {
        name: "Reportes y análisis",
        description: "Obtén insights valiosos sobre el rendimiento de tu escuela con nuestro panel de control.",
        icon: BarChart,
    },
]

export function Features() {
    return (
        <div className="py-10 md:py-32 bg-ibelick scroll-mt-44" id="features">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center">
                    <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Características</h2>
                    <p className="mt-4 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Una mejor manera de gestionar tu escuela de manejo
                    </p>
                    <p className="mt-8 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                        DriveHub ofrece todas las herramientas que necesitas para optimizar tus operaciones y mejorar la experiencia
                        de tus alumnos.
                    </p>
                </div>
                <div className="mt-16 px-6">
                    <dl className="grid gap-y-10 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
                        {features.map((feature) => (
                            <div key={feature.name} className="relative">
                                <dt>
                                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <p className="ml-16 text-lg leading-6 font-medium text-gray-900">{feature.name}</p>
                                </dt>
                                <dd className="mt-2 ml-16 text-base text-gray-500">{feature.description}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}
