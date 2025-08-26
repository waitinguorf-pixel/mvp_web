import { Location } from "@/components/onboarding/types";

export function calculateSavings(priceMonthly: number, priceYearly: number) {
    // Costo total pagando mensualmente
    const costoMensualAnual = priceMonthly * 12;

    // Ahorro en dinero
    const ahorro = costoMensualAnual - priceYearly;

    // Ahorro en porcentaje
    const porcentajeAhorro = (ahorro / costoMensualAnual) * 100;

    return {
        ahorroDinero: Math.round(ahorro),
        porcentajeAhorro: Math.round(porcentajeAhorro),
    };
}

export function buildFullNameLocation(location: Location | undefined) {
    if (!location) return "";
    return `${location.district}, ${location.province}, ${location.department}`
}