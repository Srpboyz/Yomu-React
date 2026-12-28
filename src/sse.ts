class YomuSSE extends EventTarget {
    private readonly url = "/api/sse";
    private sse: EventSource | null = null;

    constructor() {
        super();

        this.sse = new EventSource(this.url);
        this.sse.onopen = () => { };
        this.sse.onmessage = (event) => {
            if (!event.data) return;
            const message: { type: string, data: unknown } = JSON.parse(event.data)
            this.dispatchEvent(new CustomEvent(message.type, { detail: message.data }))
        };
    }
}

export enum EventType {
    SOURCE_FILTERS_UPDATED = "SOURCE_FILTERS_UPDATED",

    LIBRARY_ADD = "LIBRARY_ADD",
    LIBRARY_REMOVE = "LIBRARY_REMOVE",

    CATEGORY_CREATED = "CATEGORY_CREATED",
    CATEGORY_DELETED = "CATEGORY_DELETED",
    CATEGORY_MANGA_ADDED = "CATEGORY_MANGA_ADDED",
    CATEGORY_MANGA_REMOVED = "CATEGORY_MANGA_REMOVED",

    MANGA_DETAILS_UPDATE = "MANGA_DETAILS_UPDATE",
    CHAPTER_LIST_UPDATE = "CHAPTER_LIST_UPDATE",
    CHAPTER_READ_STATUS_CHANGED = "CHAPTER_READ_STATUS_CHANGED",
    MANGA_HISTORY_UPDATED = "MANGA_HISTORY_UPDATED",
}

export const sse = new YomuSSE();