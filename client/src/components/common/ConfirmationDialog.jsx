import Modal from './Modal';
import PrimaryButton from './PrimaryButton';
import SecondaryButton from './SecondaryButton';

export default function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  destructive = false,
  loading = false,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      <p className="text-body-md text-on-surface-variant mb-6">{message}</p>
      <div className="flex items-center justify-end gap-3">
        <SecondaryButton onClick={onClose} disabled={loading}>
          {cancelText}
        </SecondaryButton>
        {destructive ? (
          <SecondaryButton variant="destructive" onClick={onConfirm} loading={loading}>
            {confirmText}
          </SecondaryButton>
        ) : (
          <PrimaryButton onClick={onConfirm} loading={loading}>
            {confirmText}
          </PrimaryButton>
        )}
      </div>
    </Modal>
  );
}
