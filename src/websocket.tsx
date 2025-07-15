class YomuWebsocket extends EventTarget {
    private url: string | undefined
    private ws: WebSocket | null
    private attempts: number

    constructor() {
        super();

        this.url = undefined;
        this.ws = null;
        this.attempts = 0;
    }

    private createWebSocket() {
        if (this.url === undefined || this.attempts >= 3) return;
        this.attempts++;

        this.ws = new WebSocket(this.url)
        this.ws.onopen = () => { this.attempts = 0 }
        this.ws.onmessage = (event) => {
            const message: { type: string, data: any } = JSON.parse(event.data)
            this.dispatchEvent(message.type, message.data)
        }
    }

    public changeUrl(url?: string) {
        this.url = url;
        this.ws?.close();
        this.attempts = 0;
        this.createWebSocket();
    }
}

export const ws = new YomuWebsocket();

export enum EventType {
    LIBRARY_ADD = "LIBRARY_ADD",
    LIBRARY_REMOVE = "LIBRARY_REMOVE",
    MANGA_DETAILS_UPDATE = "MANGA_DETAILS_UPDATE",
    CHAPTER_LIST_UPDATE = "CHAPTER_LIST_UPDATE",
    CHAPTER_READ_STATUS_CHANGED = "CHAPTER_READ_STATUS_CHANGED",
    SOURCE_FILTERS_UPDATED = "SOURCE_FILTERS_UPDATED",
}