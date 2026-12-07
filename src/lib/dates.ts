const fmt = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' });

/** « 2024-09 » -> « sept. 2024 » */
export const monthYear = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return fmt.format(new Date(Date.UTC(y, (m ?? 1) - 1, 1)));
};

/** Durée lisible entre deux mois, fin absente = aujourd'hui. */
export const duration = (start: string, end?: string) => {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(months / 12), m = months % 12;
  return [y && `${y} an${y > 1 ? 's' : ''}`, m && `${m} mois`].filter(Boolean).join(' ');
};
