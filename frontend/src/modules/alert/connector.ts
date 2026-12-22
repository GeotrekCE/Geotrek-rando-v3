import { adaptAlerts } from './adapter';
import { fetchAlerts } from './api';
import { Alerts } from './interface';

export const getAlerts = async (language: string): Promise<Alerts> => {
  const rawAlerts = await fetchAlerts({ language });
  return adaptAlerts(rawAlerts.results);
};
