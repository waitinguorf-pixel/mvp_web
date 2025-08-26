export enum OnboardingID {
    REGISTER_COMPANY = "COMPANY_REGISTRATION",
    PLAN_SELECTION = "PLAN_SELECTION",
    ACCOUNT_VERIFICATION = "ACCOUNT_VERIFICATION",
    PASSWORD_CREATION = "PASSWORD_CREATION"
}

export interface OnboardingSteps {
    id: OnboardingID,
    title: string,
    description: string,
    order: number
}

export type Academy = {
    name: string,
    ruc: string,
    email: string,
    location_id: number,
    phone: string,
    plan_id: number,
    verification_id: number,
    password: string,
}

export interface RegistrationProps {
    formData: Academy,
    updateFormData: (data: Partial<Academy>) => void
    updateCurrentStep: React.Dispatch<React.SetStateAction<OnboardingID>>
}

export interface Location {
    location_id: number;
    district: string;
    province: string;
    department: string;
    location_code: string;
}