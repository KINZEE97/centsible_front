import { isAxiosError } from "axios";
import type { ApiError, FieldError } from "@/types/types";

function isFieldErrors(value: unknown): value is FieldError[] {
    return (
        Array.isArray(value) &&
        value.every(
            (item) =>
                item &&
                typeof item.field === "string" &&
                typeof item.message === "string",
        )
    );
}

export function getApiError(error: unknown): ApiError {
    if (!isAxiosError(error)) {
        return { message: "Something went wrong" };
    }

    if (!error.response) {
        return { message: "Could not reach the server" };
    }

    const { data, status } = error.response;

    if (data && typeof data === "object" && typeof data.message === "string") {
        return {
            message: data.message,
            errors: isFieldErrors(data.errors) ? data.errors : undefined,
        };
    }

    if (
        typeof data === "string" &&
        data.length > 0 &&
        data.length <= 200 &&
        !data.trimStart().startsWith("<")
    ) {
        return { message: data };
    }

    return { message: `Unexpected server error (${status})` };
}
