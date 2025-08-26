import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Academy, Location, OnboardingID, RegistrationProps } from "@/components/onboarding/types";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import {
    AlertCircle,
    BadgeCheck,
    Calendar,
    ChartColumn,
    Check,
    ChevronsUpDown,
    Clock,
    IdCard,
    Mail,
    MapPin,
    MessageSquare,
    MoveRight,
    PhoneCall,
    School
} from "lucide-react";
import { buildFullNameLocation } from "@/lib/general";

export function RegistrationLeft() {

    return (
        <div className="text-white text-left space-y-10">
            <h1 className="text-5xl sm:text-6xl font-medium tracking-tight">
                Gestiona tu escuela de manejo de manera
                <span className="text-sky-400"> eficiente</span>
            </h1>
            <p className="text-sm sm:text-md lg:text-lg text-slate-400">
                DriveHub te permite administrar todos los aspectos de tu escuela de manejo en un solo lugar,
                desde la gestión de horarios hasta el envío de recordatorios automáticos.
            </p>
            <ul className="space-y-4">
                <li className="flex items-center gap-5 px-8 py-6 bg-gray-900/45 rounded-xl text-gray-300 transition hover:bg-gray-900/65 hover:text-gray-100">
                    <Clock className="w-6 h-6 text-sky-400" aria-hidden="true" />
                    <span>Programa tus citas de forma sencilla</span>
                </li>
                <li className="flex items-center gap-5 px-8 py-6 bg-gray-900/45 rounded-xl text-gray-300 transition hover:bg-gray-900/65 hover:text-gray-100">
                    <Calendar className="w-6 h-6 text-sky-400" aria-hidden="true" />
                    <span>Evalúa la disponibilidad de tus horarios</span>
                </li>
                <li className="flex items-center gap-5 px-8 py-6 bg-gray-900/45 rounded-xl text-gray-300 transition hover:bg-gray-900/65 hover:text-gray-100">
                    <MessageSquare className="w-6 h-6 text-sky-400" aria-hidden="true" />
                    <span>Envía recordatorios automáticos a tus alumnos</span>
                </li>
                <li className="flex items-center gap-5 px-8 py-6 bg-gray-900/45 rounded-xl text-gray-300 transition hover:bg-gray-900/65 hover:text-gray-100">
                    <ChartColumn className="w-6 h-6 text-sky-400" aria-hidden="true" />
                    <span>Obtén métricas para mejorar tu escuela</span>
                </li>
            </ul>
        </div>
    )
}

export function RegistrationRight({ formData, updateFormData, updateCurrentStep }: RegistrationProps) {

    const [errors, setErrors] = useState<Partial<Record<keyof Academy, string>>>({})
    const [open, setOpen] = useState(false)

    const validateForm = () => {
        const newErrors: Partial<Record<keyof Academy, string>> = {}
        if (!formData.ruc) newErrors.ruc = "RUC es requerido"
        if (!formData.name) newErrors.name = "Alias es requerido"
        if (!formData.location_id) newErrors.location_id = "Ubicación es requerida"
        if (!formData.email) newErrors.email = "Correo electrónico es requerido"
        if (!formData.phone) newErrors.phone = "Número de teléfono es requerido"
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (validateForm()) {
            updateCurrentStep(OnboardingID.PLAN_SELECTION)
        }
    }

    return (
        <div className="w-full mx-5 lg:mx-auto md:max-w-3xl flex flex-col justify-center bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800">
            {/* Encabezado */}
            <div className="mb-8 space-y-3">
                <div className="flex items-center gap-3">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                            Registro de Información
                        </h2>
                        <p className="mt-1 text-gray-500 dark:text-gray-400 text-sm">
                            Completa los datos básicos de tu escuela de manejo
                        </p>
                    </div>
                </div>
                <Separator className="bg-gray-200 dark:bg-gray-800" />
            </div>

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-x-6 gap-y-4">
                {/* RUC */}
                <div className="col-span-2 md:col-span-1 space-y-1.5">
                    <Label htmlFor="ruc">
                        RUC
                    </Label>
                    <div className="relative">
                        <IdCard className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                        <Input
                            id="ruc"
                            type="text"
                            value={formData.ruc}
                            onChange={(e) => updateFormData({ ruc: e.target.value })}
                            className={cn("pl-10",
                                errors.ruc && "border-destructive focus:ring-destructive/20"
                            )}
                            placeholder="Ingresa el RUC de tu empresa"
                        />
                        {!errors.ruc && (
                            <BadgeCheck className="w-4 h-4 absolute right-3 top-3 text-green-500" />
                        )}
                    </div>
                    {errors.ruc && (
                        <div className="flex items-center gap-2 text-destructive text-sm">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.ruc}</span>
                        </div>
                    )}
                </div>

                {/* Alias */}
                <div className="col-span-2 md:col-span-1 space-y-1.5">
                    <Label htmlFor="name_academy">
                        Nombre de la Escuela
                    </Label>
                    <div className="relative">
                        <Input
                            id="name_academy"
                            type="text"
                            value={formData.name}
                            onChange={(e) => updateFormData({ name: e.target.value })}
                            className={cn("pl-10",
                                errors.name && "border-destructive focus:ring-destructive/20"
                            )}
                            placeholder="Ej: MiEscuelaDeManejo"
                        />
                        <School className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    </div>

                    {errors.name && (
                        <div className="flex items-center gap-2 text-destructive text-sm">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.name}</span>
                        </div>
                    )}
                </div>

                {/* Ubicación con autocompletado */}
                <div className="col-span-2 space-y-1.5 flex flex-col w-full">
                    <Label htmlFor="location">
                        Ubicación
                    </Label>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <div className="relative">
                                <Button
                                    id="location"
                                    type="button"
                                    variant="outline"
                                    role="combobox"
                                    aria-expanded={open}
                                    className="w-full justify-between font-normal text-muted-foreground text-sm h-10 pl-10"
                                >

                                    {formData.location_id
                                        ? buildFullNameLocation(locations.find((location) => location.location_id === formData.location_id))
                                        : "Selecciona una ubicación"}
                                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                                <MapPin className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                            </div>
                        </PopoverTrigger>
                        <PopoverContent className="p-0 w-[700px]" >
                            <Command>
                                <CommandInput placeholder="Busca tu distrito..." />
                                <CommandList>
                                    <CommandEmpty className="py-6 text-center text-sm text-gray-500">No se encontraron resultados.</CommandEmpty>
                                    <CommandGroup>
                                        {locations.map((location) => (
                                            <CommandItem
                                                key={location.location_id}
                                                value={buildFullNameLocation(location)}
                                                onSelect={(currentValue) => {
                                                    const selectedLocation = locations.find((location) => buildFullNameLocation(location) === currentValue)
                                                    if (!selectedLocation) return;
                                                    updateFormData({ location_id: selectedLocation.location_id });
                                                    setOpen(false);
                                                }}
                                            >
                                                <Check
                                                    className={cn(
                                                        "mr-2 h-4 w-4",
                                                        formData.location_id === location.location_id ? "opacity-100" : "opacity-0"
                                                    )}
                                                />
                                                {buildFullNameLocation(location)}
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </CommandList>
                            </Command>
                        </PopoverContent>
                    </Popover>
                </div>

                {/* Correo Electrónico */}
                <div className="col-span-2  space-y-1.5">
                    <Label htmlFor="email">
                        Correo Electrónico
                    </Label>
                    <div className="relative">
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateFormData({ email: e.target.value })}
                            className={cn("pl-10",
                                errors.email && "border-destructive focus:ring-destructive/20"
                            )}
                            placeholder="contacto@empresa.com"
                        />
                        <Mail className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    </div>
                    {errors.email && (
                        <div className="flex items-center gap-2 text-destructive text-sm">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.email}</span>
                        </div>
                    )}
                </div>

                {/* Teléfono con máscara */}
                <div className="col-span-2 space-y-1.5">
                    <Label htmlFor="phone">
                        Número de Teléfono
                    </Label>
                    <div className="relative">
                        <Input
                            id="phone"
                            type="tel"
                            min={9}
                            max={9}
                            value={formData.phone}
                            onChange={(e) => updateFormData({ phone: e.target.value })}
                            className={cn("pl-10",
                                errors.phone && "border-destructive focus:ring-destructive/20"
                            )}
                            placeholder="Ej: 987 654 321"
                        />
                        <PhoneCall className="w-4 h-4 absolute left-3 top-3 text-gray-400 " />
                    </div>

                    {errors.phone && (
                        <div className="flex items-center gap-2 text-destructive text-sm">
                            <AlertCircle className="w-4 h-4" />
                            <span>{errors.phone}</span>
                        </div>
                    )}
                </div>

                {/* Botón de submit */}
                <Button
                    type="submit"
                    className="col-span-2 mt-6 h-11 text-[15px] gap-2 transition-all"
                >
                    Continuar a Planes
                    <MoveRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                </Button>
            </form>
        </div>
    )
}


const locations: Location[] = [
    { location_id: 1, district: "Comas", province: "Lima", department: "Lima", location_code: "150111" },
    { location_id: 2, district: "Los Olivos", province: "Lima", department: "Lima", location_code: "150113" },
    { location_id: 3, district: "Miraflores", province: "Lima", department: "Lima", location_code: "150122" },
    { location_id: 4, district: "Arequipa", province: "Arequipa", department: "Arequipa", location_code: "040101" },
    // Agrega más ubicaciones aquí
];
