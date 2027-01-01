import {
  type MouseEvent,
  useEffect,
  useLayoutEffect as useBrowserLayoutEffect,
  useRef,
  useState,
} from 'react';

import {
  DEFAULT_ANIMATION_DURATION,
  DEFAULT_ANIMATION_EASING,
} from '#utils/constants.ts';
import { prefersReducedMotion } from '#utils/prefers-reduced-motion.ts';

import type { Props } from './accordion-item.props.ts';

const useLayoutEffect =
  typeof window === 'undefined' ? useEffect : useBrowserLayoutEffect;

const AccordionItem = (props: Props) => {
  const {
    children,
    contentClassName,
    defaultOpen = false,
    disabled = false,
    disableTriggerSelection = false,
    duration = DEFAULT_ANIMATION_DURATION,
    easing = DEFAULT_ANIMATION_EASING,
    icon,
    onOpenChange,
    open,
    trigger,
    triggerClassName,
    ...detailsProps
  } = props;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const initialOpenRef = useRef(open ?? defaultOpen);

  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : uncontrolledOpen;

  const onSummaryClick = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();

    if (detailsRef.current) {
      detailsRef.current.open = isOpen;
    }

    if (disabled) {
      return;
    }

    const nextOpen = !isOpen;

    if (!isControlled) {
      setUncontrolledOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  useLayoutEffect(() => {
    const details = detailsRef.current;
    const summary = summaryRef.current;

    if (!details || !summary || details.open === isOpen) {
      return;
    }

    if (duration <= 0 || prefersReducedMotion() || !details.animate) {
      details.open = isOpen;

      return;
    }

    const startHeight = details.offsetHeight;

    details.open = true;

    const endHeight = isOpen ? details.offsetHeight : summary.offsetHeight;
    const animation = details.animate(
      {
        height: [`${startHeight}px`, `${endHeight}px`],
        overflow: ['hidden', 'hidden'],
      },
      { duration, easing, fill: 'forwards' },
    );

    const onFinish = () => {
      details.open = isOpen;
      animation.cancel();
    };

    animation.addEventListener('finish', onFinish);

    return () => {
      animation.removeEventListener('finish', onFinish);
      animation.cancel();
    };
  }, [isOpen, duration, easing]);

  return (
    <details
      {...detailsProps}
      data-disabled={disabled || undefined}
      open={initialOpenRef.current}
      ref={detailsRef}
    >
      <summary
        aria-disabled={disabled}
        className={triggerClassName}
        onClick={onSummaryClick}
        ref={summaryRef}
        style={{
          cursor: disabled ? undefined : 'pointer',
          listStyle: 'none',
          userSelect: disableTriggerSelection ? 'none' : undefined,
          WebkitUserSelect: disableTriggerSelection ? 'none' : undefined,
        }}
      >
        {trigger}
        {typeof icon === 'function' ? icon(isOpen) : icon}
      </summary>
      <div className={contentClassName} style={{ display: 'flow-root' }}>
        {children}
      </div>
    </details>
  );
};

export { AccordionItem };
