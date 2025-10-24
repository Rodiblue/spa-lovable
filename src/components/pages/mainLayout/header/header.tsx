import React from 'react';
import styles from './header.module.scss';
import AlertIcon from './../../../../assets/sideMenu/Alerts-24.svg?react';
import { Params, useParams } from 'react-router-dom';

interface IHeaderProps {
}

export const Header: React.FC<IHeaderProps> = () => {
    let params: Readonly<Params<string>> = useParams();
    // STATE
    const [titleName, setTitleName] = React.useState<string>('');

    React.useEffect(() => {
        const url: string[] = params['*']!.split('/');
        setTitleName(url[url.length - 1].split('-').map((word: string) => word[0].toUpperCase() + word.substring(1)).join(' '));
    }, [params]);
    
    return (
        <>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['title']}>{titleName}</div>
                </div>
                <div className={styles['after-part']}>
                    <button className={styles['alert-button']}>
                        <AlertIcon/>
                    </button>
                </div>
            </div>
        </>
    );
} ;