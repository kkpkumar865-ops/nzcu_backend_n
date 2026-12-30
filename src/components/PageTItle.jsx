'use client';

import { useTitle } from '@/context/useTitleContext';
import { useEffect } from 'react';
const PageTItle = ({
  title
}) => {
  const {
    setTitle
  } = useTitle();
  useEffect(() => {
    setTitle(title);
  }, [setTitle, title]);
  return <></>;
};
export default PageTItle;