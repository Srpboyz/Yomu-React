class YomuSSE extends EventTarget {
    private readonly url: string = "/api/sse"
    private sse: EventSource | null = null
    private attempts: number = 0

    constructor() {
        super();

        if (this.attempts >= 3) return;
        this.attempts++;

        this.sse = new EventSource(this.url)
        this.sse.onopen = () => { this.attempts = 0 }
        this.sse.onmessage = (event) => {
            if (event.data === null) return;
            const message: { type: string, data: any } = JSON.parse(event.data)
            this.dispatchEvent(new CustomEvent(message.type, message.data))
        }
    }
}

export const sse = new YomuSSE();

export enum EventType {
    LIBRARY_ADD = "LIBRARY_ADD",
    LIBRARY_REMOVE = "LIBRARY_REMOVE",

    CATEGORY_CREATED = "CATEGORY_CREATED",
    CATEGORY_DELETED = "CATEGORY_DELETED",
    CATEGORY_MANGA_ADDED = "CATEGORY_MANGA_ADDED",
    CATEGORY_MANGA_REMOVED = "CATEGORY_MANGA_REMOVED",

    MANGA_DETAILS_UPDATE = "MANGA_DETAILS_UPDATE",
    CHAPTER_LIST_UPDATE = "CHAPTER_LIST_UPDATE",
    CHAPTER_READ_STATUS_CHANGED = "CHAPTER_READ_STATUS_CHANGED",
    SOURCE_FILTERS_UPDATED = "SOURCE_FILTERS_UPDATED",
}