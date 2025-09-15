// src/components/ErrorBoundary.tsx - 错误边界组件
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { useTranslation } from 'next-i18next';
import Logo from './common/Logo';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

 
