import { portalsFilter } from 'modules/utils/api.config';
import { GeotrekAPI } from 'services/api/client';
import { APIQuery, APIResponseForList } from 'services/api/interface';
import { RawAlert } from './interface';

const fieldsParamAlerts = {
  fields: 'id,name,content,type,date_update',
};

export const fetchAlerts = (query: APIQuery): Promise<APIResponseForList<RawAlert>> =>
  GeotrekAPI.get('/alert/', {
    params: { ...query, ...fieldsParamAlerts, ...portalsFilter },
  })
    .then(response => response.data)
    .catch(error => {
      console.warn('Failed to fetch alerts:', error);
      return { count: 0, next: null, previous: null, results: [] };
    });
