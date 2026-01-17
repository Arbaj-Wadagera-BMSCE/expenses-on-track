import { useState, useRef } from 'react';

const useLongPress = (onLongPress, onClick = () => {}, ms = 500) => {
  const [startLongPress, setStartLongPress] = useState(false);
  const timerId = useRef();

  const start = (event) => {
    // Prevent default browser context menu on mobile
    // event.preventDefault(); 
    setStartLongPress(true);
    timerId.current = setTimeout(() => {
      onLongPress(event);
      setStartLongPress(false);
    }, ms);
  };

  const stop = (event, shouldTriggerClick = true) => {
    if (startLongPress && shouldTriggerClick && timerId.current) {
      onClick(event);
    }
    setStartLongPress(false);
    clearTimeout(timerId.current);
    timerId.current = null;
  };

  return {
    onMouseDown: (e) => start(e),
    onMouseUp: (e) => stop(e),
    onMouseLeave: (e) => stop(e, false),
    onTouchStart: (e) => start(e),
    onTouchEnd: (e) => stop(e),
  };
};

export default useLongPress;