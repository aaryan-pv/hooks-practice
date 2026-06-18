import { useEffect, useRef } from "react";

type EventTargetType =
  | Window
  | Document
  | HTMLElement;

export function useEventListener<
  K extends keyof WindowEventMap
>(
  target: EventTargetType,
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  options?: boolean | AddEventListenerOptions,
): void {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (event: Event) => {
      savedHandler.current(
        event as WindowEventMap[K],
      );
    };
 
    target.addEventListener(
      eventName,
      listener as EventListener,
      options,
    );

    return () => {
      target.removeEventListener(
        eventName,
        listener as EventListener,
        options,
      );
    };
  }, [target, eventName, options]);
}