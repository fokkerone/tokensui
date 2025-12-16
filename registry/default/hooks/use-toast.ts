'use client';

import { Toast } from '@base-ui/react';

export const toastManager = Toast.createToastManager();

export const useToast = Toast.useToastManager;
