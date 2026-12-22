import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { getAlerts } from 'modules/alert/connector';
import { Alerts } from 'modules/alert/interface';
import { getDefaultLanguage } from 'modules/header/utills';

const DISMISSED_MODAL_KEY = 'dismissedAlertModal';

export const useAlerts = () => {
  const language = useRouter().locale ?? getDefaultLanguage();
  const [dismissedModal, setDismissedModal] = useState<string | null>(null);

  const { data } = useQuery<Alerts, Error>({
    queryKey: ['alerts', language],
    queryFn: () => getAlerts(language),
  });

  useEffect(() => {
    setDismissedModal(localStorage.getItem(DISMISSED_MODAL_KEY));
  }, []);

  const modalVersion = data?.modal ? `${data.modal.id}-${data.modal.dateUpdate}` : null;

  const closeModal = () => {
    if (modalVersion !== null) {
      localStorage.setItem(DISMISSED_MODAL_KEY, modalVersion);
      setDismissedModal(modalVersion);
    }
  };

  return {
    banner: data?.banner ?? null,
    modal: modalVersion !== dismissedModal ? data?.modal ?? null : null,
    closeModal,
  };
};
