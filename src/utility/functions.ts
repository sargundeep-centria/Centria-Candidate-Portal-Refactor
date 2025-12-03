/**
 * This function can be used anywhere in the app to greet the user
 * @param userName The user's first name
 * @returns A kind greeting message
 */
export const sayHello = (userName: string): string => {
    return 'Welcome ' + userName + '!'
}

/**
 * Masks a phone number to show only the last 4 digits
 * @param phoneNumber The full phone number to mask
 * @returns Masked phone number in format "XXX XXX 4578"
 */
export const maskPhoneNumber = (phoneNumber: string | null): string => {
    if (!phoneNumber) {
        return 'XXX XXX XXXX';
    }
    
    // Remove all non-digit characters
    const digitsOnly = phoneNumber.replace(/\D/g, '');
    
    // Get last 4 digits
    const lastFour = digitsOnly.slice(-4);
    
    // Return masked format
    return `XXX XXX ${lastFour}`;
}

/**
 * Formats a phone number to (XXX) XXX-XXXX format
 * @param phone The phone number to format (handles +1 prefix and 10-digit numbers)
 * @returns Formatted phone number in format "(480) 891-0245"
 */
export const formatPhoneNumber = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');
    
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
        const without1 = cleaned.slice(1);
        return `(${without1.slice(0, 3)}) ${without1.slice(3, 6)}-${without1.slice(6)}`;
    }
    
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    
    return phone;
};
