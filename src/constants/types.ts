import React from 'react';
import { SvgProps } from 'react-native-svg';

export interface Category {
  key: string;
  title: string;
  icon: React.FC<SvgProps>; 
  color: string;
}