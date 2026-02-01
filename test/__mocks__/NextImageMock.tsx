/* eslint-disable @next/next/no-img-element */
// test/__mocks__/NextImageMock.tsx
import * as React from 'react';

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  // Next/Image 常用 props，保持兼容，不抛 warning
  _fill?: boolean;
  _priority?: boolean;
  sizes?: string;
};

const NextImageMock: React.FC<Props> = ({ src = '', alt = '', ...rest }) => {
  // 去掉非 DOM 布尔属性，避免 console 警告
  const { _fill, _priority, ...imgProps } = rest;
  return <img src={typeof src === 'string' ? src : ''} alt={alt} {...imgProps} />;
};

export default NextImageMock;

