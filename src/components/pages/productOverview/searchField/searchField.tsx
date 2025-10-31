import React from 'react';
import styles from './searchField.module.scss';
import LoopIcon from './../../../../assets/icons/MagnifyingGlass-16.svg?react';

interface ISearchFieldProps {};

export const SearchField: React.FC<ISearchFieldProps> = () => {

    const handleInputNewThreadNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        // setNewThreadName(event.target.value);
    };

    return <label className={styles['search-input']}>
        <input type={'text'}
            id={'product-overview-search-input-3201084'}
            placeholder={'Search'}
            onChange={handleInputNewThreadNameChange}
        ></input>
        <LoopIcon/>
    </label>
};