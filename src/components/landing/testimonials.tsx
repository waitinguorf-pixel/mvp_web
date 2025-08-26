import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function Testimonials() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    })

    return (
        <section
            className="py-12 bg-ibelick overflow-hidden md:py-20 lg:py-24 px-5 md:px-0"
            id="testimonials"
        >
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                >
                    <img
                        className="mx-auto h-8"
                        src="/placeholder.svg?height=32&width=160"
                        alt="Logotipo de Autoescuela Rápida"
                    />
                    <blockquote className="mt-10">
                        <div className="max-w-3xl mx-auto text-center text-2xl leading-9 font-medium text-gray-900">
                            <p>
                                &ldquo;DriveHub ha revolucionado la forma en que gestionamos nuestra escuela de manejo. Ahora podemos
                                programar clases, enviar recordatorios y analizar nuestro rendimiento de manera eficiente. ¡Nuestros
                                alumnos y profesores están encantados!&rdquo;
                            </p>
                        </div>
                        <footer className="mt-8">
                            <div className="md:flex md:items-center md:justify-center">
                                <div className="md:flex-shrink-0">
                                    <img
                                        className="mx-auto h-10 w-10 rounded-full"
                                        src="/placeholder.svg?height=40&width=40"
                                        alt="Foto de Ana García"
                                    />
                                </div>
                                <div className="mt-3 text-center md:mt-0 md:ml-4 md:flex md:items-center">
                                    <div className="text-base font-medium text-gray-900">Ana García</div>
                                    <svg className="hidden md:block mx-1 h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M11 0h3L9 20H6l5-20z" />
                                    </svg>
                                    <div className="text-base font-medium text-gray-500">Directora, Autoescuela Rápida</div>
                                </div>
                            </div>
                        </footer>
                    </blockquote>
                </motion.div>
            </div>
        </section>
    )
}

