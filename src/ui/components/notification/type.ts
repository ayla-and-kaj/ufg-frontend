export const NotificationType = {
    INFO: "info",
    SUCCESS: "success",
    WARNING: "warning",
    ERROR: "error",
} as const;

export type NotificationType =
    (typeof NotificationType)[keyof typeof NotificationType];
