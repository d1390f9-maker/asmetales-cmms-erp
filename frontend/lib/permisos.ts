'use client';

export function getPermisos(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.permisos || [];
  } catch {
    return [];
  }
}

export function isSuperAdmin(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.es_super_admin === true;
  } catch {
    return false;
  }
}

export function hasPermiso(modulo: string, accion: string): boolean {
  if (isSuperAdmin()) return true;
  const permisos = getPermisos();
  if (permisos.length === 0) return true;
  return permisos.includes(`${modulo}:${accion}`);
}

export function canCreate(modulo: string): boolean {
  return hasPermiso(modulo, 'crear');
}

export function canEdit(modulo: string): boolean {
  return hasPermiso(modulo, 'editar');
}

export function canDelete(modulo: string): boolean {
  return hasPermiso(modulo, 'eliminar');
}
