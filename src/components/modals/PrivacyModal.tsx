import { EMAIL } from '../../data';
import { Modal } from '../ui';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Политика конфиденциальности"
      panelClassName="max-w-2xl"
    >
      <h2 className="font-serif text-3xl font-semibold">Политика конфиденциальности</h2>
      <div className="mt-5 space-y-4 leading-relaxed text-ink/70">
        <p>
          <b>Демонстрационный текст.</b> Замените его на утверждённую политику клиники перед
          запуском сайта.
        </p>
        <p>
          Мы обрабатываем имя и номер телефона только для записи на приём и обратной связи. Данные
          хранятся на защищённых серверах, не передаются третьим лицам в маркетинговых целях и
          удаляются по запросу.
        </p>
        <p>
          Отправляя форму, вы даёте согласие на обработку персональных данных. Вы можете отозвать
          согласие, написав на {EMAIL}.
        </p>
      </div>
    </Modal>
  );
}
