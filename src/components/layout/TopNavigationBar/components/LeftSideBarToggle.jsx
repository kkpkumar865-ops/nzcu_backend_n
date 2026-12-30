'use client';

import IconifyIcon from '@/components/wrappers/IconifyIcon';
import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useLayoutContext } from '@/context/useLayoutContext';
const LeftSideBarToggle = () => {
  const {
    menu: {
      size
    },
    changeMenu: {
      size: changeMenuSize
    },
    toggleBackdrop
  } = useLayoutContext();
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const isToggling = useRef(false);

  const handleMenuSize = () => {
    if (size === 'hidden') {
      if (!isToggling.current) {
        isToggling.current = true;
        toggleBackdrop();
        setTimeout(() => {
          isToggling.current = false;
        }, 100);
      }
    }
    if (size === 'condensed') changeMenuSize('default'); else if (size === 'default') changeMenuSize('condensed');
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else if (size === 'hidden' && !isToggling.current) {
      isToggling.current = true;
      toggleBackdrop();
      setTimeout(() => {
        isToggling.current = false;
      }, 100);
    }
  }, [pathname, size, toggleBackdrop]);
  return <div className="topbar-item">
    <button type="button" onClick={handleMenuSize} className="button-toggle-menu me-2">
      <IconifyIcon icon="solar:hamburger-menu-broken" className="fs-24 align-middle" />
    </button>
  </div>;
};
export default LeftSideBarToggle;