import parse from 'html-react-parser';
import * as Dialog from '@radix-ui/react-dialog';
import { FormattedMessage } from 'react-intl';
import { Cross } from 'components/Icons/Cross';
import { useAlerts } from './useAlerts';

export const Alerts: React.FC = () => {
  const { banner, modal, closeModal } = useAlerts();

  return (
    <>
      {banner !== null && (
        <div
          id="alert_banner"
          className="content-WYSIWYG relative z-header col-span-full px-4 py-2 bg-amber-400 text-black"
        >
          {parse(banner.content)}
        </div>
      )}
      {modal !== null && (
        <Dialog.Root open onOpenChange={closeModal}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-sliderMenu grid place-items-center overflow-y-auto desktop:p-4 bg-black/60">
              <Dialog.Content
                id="alert_modal"
                className="relative w-full max-w-lg p-10 rounded-lg bg-white shadow-lg"
                aria-describedby={undefined}
              >
                <Dialog.Close className="absolute right-2 top-2 flex items-center justify-center size-8 rounded-full bg-white shadow-md">
                  <Cross size={20} aria-hidden />
                  <span className="sr-only">
                    <FormattedMessage id="details.close" />
                  </span>
                </Dialog.Close>
                <Dialog.Title className="sr-only">{modal.name}</Dialog.Title>
                <div className="content-WYSIWYG">{parse(modal.content)}</div>
              </Dialog.Content>
            </Dialog.Overlay>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </>
  );
};
