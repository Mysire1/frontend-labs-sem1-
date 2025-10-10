import { Validation } from './validation';
import { Modal as BootstrapModal } from 'bootstrap';

export class Modal {
    private static container: HTMLElement;

    public static init(containerId: string): void {
        this.container = document.getElementById(containerId)!;
    }

    public static promptUserID(): Promise<number | null> {
        return new Promise((resolve) => {
            this.container.innerHTML = `
                <div class="modal fade" id="user-prompt-modal" tabindex="-1">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title">Введіть ID користувача</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <div class="modal-body">
                                <input type="text" class="form-control" id="modal-input-id" placeholder="ID">
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Скасувати</button>
                                <button type="button" class="btn btn-primary" id="modal-confirm-btn">Зберегти</button>
                            </div>
                        </div>
                    </div>
                </div>`;

            const modalElement = document.getElementById('user-prompt-modal')!;
            const inputElement = document.getElementById(
                'modal-input-id'
            ) as HTMLInputElement;
            const confirmBtn = document.getElementById('modal-confirm-btn')!;

            const bootstrapModal = new BootstrapModal(modalElement);

            const handleConfirm = () => {
                const value = inputElement.value;
                if (Validation.isNumber(value)) {
                    resolve(parseInt(value, 10));
                } else {
                    resolve(null);
                }
                bootstrapModal.hide();
            };

            confirmBtn.addEventListener('click', handleConfirm);

            modalElement.addEventListener('hidden.bs.modal', () => {
                this.container.innerHTML = '';
                resolve(null);
            });

            bootstrapModal.show();
        });
    }

    public static alert(title: string, message: string): void {
        this.container.innerHTML = `
            <div class="modal fade" id="alert-modal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${title}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <p>${message}</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Зрозуміло</button>
                        </div>
                    </div>
                </div>
            </div>`;

        const modalElement = document.getElementById('alert-modal')!;
        const bootstrapModal = new BootstrapModal(modalElement);

        modalElement.addEventListener('hidden.bs.modal', () => {
            this.container.innerHTML = '';
        });

        bootstrapModal.show();
    }
}
