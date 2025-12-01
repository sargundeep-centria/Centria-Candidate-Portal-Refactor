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
