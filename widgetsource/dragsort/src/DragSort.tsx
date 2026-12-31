import { createElement, ReactElement, useEffect, useRef } from "react";
import { DragSortContainerProps } from "../typings/DragSortProps";

// Markup this widget relies on:
//   .stat-grid-list  a list whose rows may be reordered among themselves
//   .stat-drag-handle  the grip inside a row
//   .stat-row-key  a (hidden) element inside a row holding the row's key
const LIST = ".stat-grid-list";
const HANDLE = ".stat-drag-handle";
const KEY = ".stat-row-key";

function rowsOf(list: Element): HTMLElement[] {
    return Array.from(list.querySelectorAll<HTMLElement>(":scope > ul > li"));
}

function keyOf(row: Element): string {
    return row.querySelector(KEY)?.textContent?.trim() ?? "";
}

export function DragSort(props: DragSortContainerProps): ReactElement {
    // The listeners are attached once, so they read the latest props through this ref.
    const latest = useRef(props);
    latest.current = props;

    useEffect(() => {
        let row: HTMLElement | null = null;
        let rows: HTMLElement[] = [];
        let insertAt = -1;

        const clearMarks = (): void => {
            rows.forEach(r => r.classList.remove("stat-drop-before", "stat-drop-after"));
        };

        const stop = (): void => {
            clearMarks();
            row?.classList.remove("stat-dragging");
            document.body.classList.remove("stat-drag-active");
            row = null;
            insertAt = -1;
        };

        const save = (moved: HTMLElement, list: HTMLElement[], at: number): void => {
            const from = list.indexOf(moved);
            if (at < 0 || at === from || at === from + 1) {
                return;
            }
            const keys = list.map(keyOf);
            const [key] = keys.splice(from, 1);
            keys.splice(at > from ? at - 1 : at, 0, key);
            const { orderAttribute, onReorder } = latest.current;
            if (orderAttribute.readOnly || keys.some(k => k === "")) {
                return;
            }
            orderAttribute.setValue(keys.join("|") + "|");
            onReorder?.execute();
        };

        const onDown = (e: PointerEvent): void => {
            const handle = (e.target as Element).closest?.(HANDLE);
            const li = handle?.closest("li");
            const list = li?.closest(LIST);
            if (e.button !== 0 || !li || !list) {
                return;
            }
            e.preventDefault();
            row = li;
            rows = rowsOf(list);
            row.classList.add("stat-dragging");
            document.body.classList.add("stat-drag-active");
        };

        const onMove = (e: PointerEvent): void => {
            if (!row) {
                return;
            }
            // Near the top or bottom of the window, scroll along.
            if (e.clientY < 80 || e.clientY > window.innerHeight - 60) {
                const scroller = row.closest(".mx-scrollcontainer-wrapper") ?? document.scrollingElement;
                scroller?.scrollBy(0, e.clientY < 80 ? -14 : 14);
            }
            clearMarks();
            const below = rows.findIndex(r => {
                const box = r.getBoundingClientRect();
                return e.clientY < box.top + box.height / 2;
            });
            insertAt = below < 0 ? rows.length : below;
            if (below < 0) {
                rows[rows.length - 1].classList.add("stat-drop-after");
            } else {
                rows[below].classList.add("stat-drop-before");
            }
        };

        const onUp = (): void => {
            if (row) {
                save(row, rows, insertAt);
                stop();
            }
        };

        document.addEventListener("pointerdown", onDown);
        document.addEventListener("pointermove", onMove);
        document.addEventListener("pointerup", onUp);
        document.addEventListener("pointercancel", stop);
        return () => {
            stop();
            document.removeEventListener("pointerdown", onDown);
            document.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerup", onUp);
            document.removeEventListener("pointercancel", stop);
        };
    }, []);

    return <span className="stat-drag-sort" hidden />;
}
