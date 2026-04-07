import { parsePhoneNumberWithError } from 'libphonenumber-js'
import type { CountryCode } from 'libphonenumber-js'


export const isValidEmail = (email: string): boolean => /\S+@\S+\.\S+/.test(email)

export const passwordRequirements = (password: string): string[] => {
    const requirements = []

    if (password.length < 8) requirements.push("At least 8 characters")
    if (!/[A-Z]/.test(password)) requirements.push("At least one uppercase letter")
    if (!/[a-z]/.test(password)) requirements.push("At least one lowercase letter")
    if (!/[0-9]/.test(password)) requirements.push("At least one number")
    if (!/[^A-Za-z0-9]/.test(password)) requirements.push("At least one special character")
    return requirements
}

export const isValidPassword = (password: string): boolean => {
    return passwordRequirements(password).length === 0
}

export const isPhoneValid = (country: string, phone: string): boolean => {
    try {
        return parsePhoneNumberWithError(phone, country as CountryCode).isValid()
    } catch (e) {
        return false
    }
}