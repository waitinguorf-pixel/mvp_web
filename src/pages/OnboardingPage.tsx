import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RegistrationLeft, RegistrationRight } from "@/components/onboarding/registration";
import { PlanSelectionLeft, PlanSelectionRight } from "@/components/onboarding/plan-selection";
import { CodeVerificationLeft, CodeVerificationRight } from "@/components/onboarding/code-verification";
import { PasswordCreationLeft, PasswordCreationRight } from "@/components/onboarding/password-creation";
import { ConstellationBackground } from "@/components/onboarding/constellation";
import { Academy, OnboardingID, OnboardingSteps } from "@/components/onboarding/types";
import { onboarding_steps } from "@/lib/hard-data";

export function OnboardingPage() {

    const [currentStep, setCurrentStep] = useState<OnboardingID>(OnboardingID.REGISTER_COMPANY)
    const [formData, setFormData] = useState<Academy>({
        name: "",
        ruc: "",
        email: "",
        location_id: 0,
        phone: "",
        plan_id: 0,
        verification_id: 0,
        password: "",
    })

    const updateFormData = (newData: Partial<typeof formData>) => {
        setFormData((prev) => ({ ...prev, ...newData }))
    }

    return (
        <div className="min-h-screen flex">
            {/* Information Section */}
            <div className="hidden lg:flex lg:w-2/5 overflow-hidden relative">
                <ConstellationBackground />
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="relative w-full max-w-lg mx-auto flex flex-col justify-around items-center gap-10 text-center"
                    >
                        {currentStep === OnboardingID.REGISTER_COMPANY && <RegistrationLeft />}
                        {currentStep === OnboardingID.PLAN_SELECTION && <PlanSelectionLeft />}
                        {currentStep === OnboardingID.ACCOUNT_VERIFICATION && <CodeVerificationLeft />}
                        {currentStep === OnboardingID.PASSWORD_CREATION && <PasswordCreationLeft />}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Form Section */}
            <div className="w-full lg:w-2/3 max-h-screen bg-ibelick pt-10 space-y-16 overflow-y-scroll">
                <StepsIndicator onboarding_steps={onboarding_steps} currentStepID={currentStep} />
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className=""
                    >
                        {currentStep === OnboardingID.REGISTER_COMPANY && (
                            <RegistrationRight
                                formData={formData}
                                updateFormData={updateFormData}
                                updateCurrentStep={setCurrentStep}
                            />
                        )}
                        {currentStep === OnboardingID.PLAN_SELECTION && (
                            <PlanSelectionRight
                                formData={formData}
                                updateFormData={updateFormData}
                                updateCurrentStep={setCurrentStep}
                            />
                        )}
                        {currentStep === OnboardingID.ACCOUNT_VERIFICATION && (
                            <CodeVerificationRight
                                formData={formData}
                                updateFormData={updateFormData}
                                updateCurrentStep={setCurrentStep}
                            />
                        )}
                        {currentStep === OnboardingID.PASSWORD_CREATION && (
                            <PasswordCreationRight formData={formData} updateFormData={updateFormData} updateCurrentStep={setCurrentStep} />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
            {/* Botón de ayuda flotante */}
            <motion.button
                className="fixed bottom-6 right-6 bg-white shadow-lg rounded-full p-4 flex items-center space-x-2 hover:bg-gray-50 transition-colors group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                    // Aquí puedes agregar la lógica para mostrar el modal/chat de ayuda
                    alert("¿Necesitas ayuda? Contáctanos en soporte@drivehub.com")
                }}
            >
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                </div>
                <span className="text-gray-700 font-medium hidden group-hover:inline">¿Necesitas ayuda?</span>
            </motion.button>
        </div>
    )
}



const StepsIndicator = ({ onboarding_steps, currentStepID }: { onboarding_steps: OnboardingSteps[]; currentStepID: OnboardingID }) => {

    const currentStep = onboarding_steps.find(step => step.id === currentStepID) as OnboardingSteps

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                {onboarding_steps.map(step => (
                    <div key={step.id} className="flex flex-col items-center">
                        <div
                            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200 ${step.order <= currentStep?.order
                                ? "bg-gradient-to-r from-sky-300 to-sky-500 text-white shadow-lg shadow-blue-600/20"
                                : "bg-gray-100 text-gray-400"
                                }`}
                        >
                            {step.order}
                        </div>
                        <span className="mt-2 text-xs sm:text-sm text-gray-600 hidden sm:block">{step.title}</span>
                    </div>
                ))}
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-sky-300 to-sky-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep?.order + 1) / onboarding_steps.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>
        </div>
    )
}