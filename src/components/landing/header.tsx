import { Button } from "@/components/ui/button"
import Logo from "@/assets/images/logo.png"
import { Link } from "react-router"

export function Header() {

    return (
        <header className="sticky top-0 z-50 bg-white shadow-[0_2px_4px_rgba(0,149,255,0.1)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center items-center py-4 md:justify-start md:space-x-10">
                    <div className="flex justify-start lg:w-0 lg:flex-1">
                        <a href="/">
                            <span className="sr-only">DriveHub</span>
                            <img
                                className="object-cover w-36 transition-transform hover:scale-105 mx-auto"
                                src={Logo}
                                alt="DriveHub"
                            />
                        </a>
                    </div>
                    <nav className="hidden md:flex space-x-10">
                        <a href="#features" className="text-base font-medium text-gray-500 hover:text-blue-600 transition-colors">
                            Características
                        </a>
                        <a href="#pricing" className="text-base font-medium text-gray-500 hover:text-blue-600 transition-colors">
                            Precios
                        </a>
                        <a
                            href="#testimonials"
                            className="text-base font-medium text-gray-500 hover:text-blue-600 transition-colors"
                        >
                            Testimonios
                        </a>
                    </nav>
                    <div className="hidden md:flex items-center justify-end md:flex-1 lg:w-0">
                        <Button
                            variant="outline"
                            className="ml-8 whitespace-nowrap border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                        >
                            <Link to="/login">Iniciar sesión</Link>
                        </Button>
                        <Button className="ml-8 whitespace-nowrap bg-blue-600 hover:bg-blue-700 transition-colors">
                            <Link to="/onboard">Registrarse</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    )
}

