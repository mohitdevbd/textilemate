import React, { createContext, useContext } from 'react';

const CategoryContext = createContext<string | undefined>(undefined);

export const CategoryProvider: React.FC<{ category: string | undefined; children: React.ReactNode }> = ({ category, children }) => {
  return <CategoryContext.Provider value={category}>{children}</CategoryContext.Provider>;
};

export const useCategory = () => useContext(CategoryContext);
