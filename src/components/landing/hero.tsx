import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import HeroCover from "@/assets/images/task.png"

export function Hero() {
    return (
        <div className="relative overflow-hidden bg-ibelick">
            <div className="max-w-7xl mx-auto">
                <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                    <main className="mt-10 mx-5 md:mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="sm:text-center lg:text-left"
                        >
                            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                <span className="block xl:inline">Gestiona tu escuela de manejo con </span>
                                <span className="block text-blue-600 xl:inline">DriveHub</span>
                            </h1>
                            <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                Simplifica la programación de clases, gestiona horarios y mejora la comunicación con tus alumnos. Todo
                                en una sola plataforma.
                            </p>
                            <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="rounded-md shadow">
                                    <Button size="lg" className="w-full">
                                        Comienza gratis
                                    </Button>
                                </motion.div>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-3 sm:mt-0 sm:ml-3">
                                    <Button size="lg" variant="outline" className="w-full">
                                        Saber más
                                    </Button>
                                </motion.div>
                            </div>
                        </motion.div>
                    </main>
                </div>
            </div>
            <div className="lg:absolute lg:-top-28 lg:right-16 lg:w-1/2 ">
                <motion.img
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
                    src={HeroCover}
                    alt="Escuela de manejo usando DriveHub"
                />
            </div>
        </div>
    )
}

