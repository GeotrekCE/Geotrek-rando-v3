export interface RawAlert {
  id: number;
  name: string;
  content: string;
  type: 'modal' | 'banner';
  date_update: string;
}

export interface Alert {
  id: number;
  name: string;
  content: string;
  dateUpdate: string;
}

export interface Alerts {
  banner: Alert | null;
  modal: Alert | null;
}
