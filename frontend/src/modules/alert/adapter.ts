import { Alert, Alerts, RawAlert } from './interface';

const adaptAlert = (rawAlert?: RawAlert): Alert | null => {
  if (rawAlert === undefined) {
    return null;
  }
  return {
    id: rawAlert.id,
    name: rawAlert.name,
    content: rawAlert.content,
    dateUpdate: rawAlert.date_update,
  };
};

export const adaptAlerts = (rawAlerts: RawAlert[]): Alerts => ({
  banner: adaptAlert(rawAlerts.find(({ type }) => type === 'banner')),
  modal: adaptAlert(rawAlerts.find(({ type }) => type === 'modal')),
});
