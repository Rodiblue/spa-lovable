import React from 'react';

export const useLocalStorage = (key: any, defData: any) => {
    const [state, set_state] = React.useState(() => {
        const local_data = localStorage.getItem(key);
        return local_data || defData;
    });
    React.useEffect(() => {
        localStorage.setItem(key, state);
    }, [key, state]);
    return [state, set_state];
};