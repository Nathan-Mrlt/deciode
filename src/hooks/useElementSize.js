import * as React from "react";

export function useElementSize(element) {
  const [size, setSize] = React.useState({
    width: undefined,
    height: undefined,
  });

  React.useLayoutEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setSize({ width, height });
      }
    });

    if (element.current) {
      resizeObserver.observe(element.current);
      const { width, height } = element.current.getBoundingClientRect();
      setSize({ width, height });
    }

    return () => {
      if (element.current) {
        resizeObserver.unobserve(element.current);
      }
    };
  }, [element]);

  return size;
}
