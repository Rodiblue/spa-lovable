import { toast } from 'react-toastify';
import { alertActions } from '../actions';

let lastAlertId: string = '';

export const showAlert = (store: any) => {
    const alert: any = store.getState().alert;
    if (!alert.hasOwnProperty('id') || alert.id === lastAlertId) {
        return;
    }

    lastAlertId = alert.id;

    toast(alert.message,
        {
            toastId: alert.id,
            position: 'bottom-center',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: false,
            type: alert.type,
            progress: undefined,
            onClose: () => store.dispatch(alertActions.clear())
        });
};