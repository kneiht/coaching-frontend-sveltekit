
export type Response<T> = {
    success: boolean;
    message: string;
    data?: T;
    meta?: PaginationMeta;
    errors?: Record<string, string> | null;
}

// For pagination metadata
export type PaginationMeta = {
    total: number;
    page: number;
    page_size: number;
    page_count: number;
    has_next: boolean;
    has_previous: boolean;
    next_page: number | null;
    previous_page: number | null;
}