import { useEffect, useState, RefObject } from "react";
/**
 * Hook that returns the current dimensions of an HTML element.
 * Doesn't play well with SVG.
 */
const useResizeObserver = (ref: RefObject<Element>): DOMRect | undefined => {
  const [dimensions, setDimensions] = useState<DOMRect | undefined>(undefined);
  useEffect(() => {
    const observeTarget = ref.current;
    if (!observeTarget) return;
    const resizeObserver = new ResizeObserver(entries => {
      entries.forEach(entry => {
        setDimensions(entry.contentRect);
      });
    });
    resizeObserver.observe(observeTarget);
    return () => {
      resizeObserver.unobserve(observeTarget);
    };
  }, [ref]);
  return dimensions;
};

export default useResizeObserver;