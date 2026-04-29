import { useState } from 'react';

export function useEntityDialog<T>() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [entity, setEntity] = useState<T | undefined>();

  const openToEdit = (entityToEdit: T) => {
    setEntity(entityToEdit);
    setIsFormOpen(true);
  };

  const openToCreate = () => {
    setEntity(undefined);
    setIsFormOpen(true);
  };

  return {
    isFormOpen,
    entity,
    openToEdit,
    openToCreate,
    setIsFormOpen,
  };
}
