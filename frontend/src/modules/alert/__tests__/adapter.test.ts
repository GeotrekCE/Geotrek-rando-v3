import { adaptAlerts } from '../adapter';
import { RawAlert } from '../interface';

describe('alert adapter', () => {
  const rawModal: RawAlert = {
    id: 1,
    name: 'Modal',
    content: '<p>Modal content</p>',
    type: 'modal',
    date_update: '2026-12-15T12:00:00+01:00',
  };
  const rawBanner: RawAlert = {
    id: 3,
    name: 'Banner',
    content: '<p>Banner content</p>',
    type: 'banner',
    date_update: '2026-12-15T14:00:00+01:00',
  };

  it('returns the banner and the modal', () => {
    expect(adaptAlerts([rawModal, rawBanner])).toEqual({
      banner: {
        id: 3,
        name: 'Banner',
        content: '<p>Banner content</p>',
        dateUpdate: '2026-12-15T14:00:00+01:00',
      },
      modal: {
        id: 1,
        name: 'Modal',
        content: '<p>Modal content</p>',
        dateUpdate: '2026-12-15T12:00:00+01:00',
      },
    });
  });

  it('returns null when an alert type is missing', () => {
    expect(adaptAlerts([rawBanner]).modal).toBeNull();
    expect(adaptAlerts([]).banner).toBeNull();
  });

  it('keeps the first alert of each type', () => {
    expect(adaptAlerts([rawModal, { ...rawModal, id: 2 }]).modal?.id).toBe(1);
  });
});
