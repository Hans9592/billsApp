import { CanActivateFn } from '@angular/router';

// Simula un feature flag. Ponlo en false para deshabilitar la ruta de gastos.
const billsFeatureEnabled = true;

export const featureToggleGuard: CanActivateFn = () => {
  if (billsFeatureEnabled) {
    return true;
  }

  console.warn('La funcionalidad de gastos está deshabilitada.');
  return false;
};
