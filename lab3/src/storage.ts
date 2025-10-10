export class Storage {
    public static save<T>(key: string, data: T): void {
        try {
            const serializedData = JSON.stringify(data);
            localStorage.setItem(key, serializedData);
        } catch (error) {
            console.error(
                `Error saving data to LocalStorage for key "${key}":`,
                error
            );
        }
    }

    public static get<T>(key: string): T | null {
        try {
            const data = localStorage.getItem(key);
            if (data === null) {
                return null;
            }
            return JSON.parse(data) as T;
        } catch (error) {
            console.error(
                `Error retrieving data from LocalStorage for key "${key}":`,
                error
            );
            return null;
        }
    }

    public static clear(): void {
        localStorage.clear();
    }
}
