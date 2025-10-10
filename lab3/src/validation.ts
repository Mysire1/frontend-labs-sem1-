export class Validation {
    public static isNotEmpty(value: string): boolean {
        return value.trim() !== '';
    }

    public static isNumber(value: string): boolean {
        const numberRegex = /^\d+$/;
        return numberRegex.test(value);
    }

    public static isValidYear(value: string): boolean {
        const yearRegex = /^\d{4}$/;
        if (!yearRegex.test(value)) {
            return false;
        }

        const year = parseInt(value, 10);
        const currentYear = new Date().getFullYear();

        return year > 1000 && year <= currentYear;
    }
}
