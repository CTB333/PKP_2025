import React from 'react';
import ServiceCard from './ServiceCard';

export const LoadingCards = () => {
  return (
    <>
      <ServiceCard loading />
      <ServiceCard loading />
      <ServiceCard loading />
      <ServiceCard loading />
    </>
  );
};
