export interface ScheduledTaskI {
    key: string
    date: string
    title: string
}

export interface ScheduledTask extends EventEmitter {
    now: (now?: Date) => void;
    start: () => void;
    stop: () => void;
}

enum ScheduledTaskStatus {
    ACTIVE,
    CANCELLED
}
    