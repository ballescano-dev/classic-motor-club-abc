import { CanDeactivateFn } from '@angular/router';

export interface NotSaved {
  itemsNotSaved():boolean;
}

export const notSavedGuard: CanDeactivateFn<NotSaved> = (component, currentRoute, currentState, nextState) => {
  if (!component.itemsNotSaved()) return true;
  return confirm('Hay cambios sin guardar... ¿desea continuar?');
};
