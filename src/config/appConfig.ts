import { signal } from "@preact/signals-react";

export const appName = signal<string>(
    import.meta.env.VITE_APP_NAME || "Kappa App"
);

export const getAppName = (): string => {
    return appName.value;
};

export const setAppName = (name: string): void => {
    appName.value = name;
};
