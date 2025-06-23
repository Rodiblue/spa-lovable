import localforage from 'localforage';

localforage.config({
    name: 'cs-db',
    driver: [
        localforage.LOCALSTORAGE,
        localforage.INDEXEDDB,
        localforage.WEBSQL
    ]
});

export { localforage };