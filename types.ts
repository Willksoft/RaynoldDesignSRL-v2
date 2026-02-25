import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: 'red' | 'green' | 'white';
}

export interface ProductItem {
  id: string;
  title: string;
  category: string;
  image: string;
  price?: string;
  description?: string; // New field for detailed view
}

export interface ContactInfo {
  whatsapp: string;
  instagram: string;
  email: string;
  domain: string;
  address?: string;
}

export enum FormStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}