export const passwordRules = [
    {
        id: "length",
        label: "At least 8 characters",
        test: (value: string) => value.length >= 8,
    },
    {
        id: "letter",
        label: "At least one letter",
        test: (value: string) => /[A-Za-z]/.test(value),
    },
    {
        id: "number",
        label: "At least one number",
        test: (value: string) => /\d/.test(value),
    },
];
