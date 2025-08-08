let yFilesLicense: any;

if (import.meta.env.REACT_APP_ENVIRONMENT === 'lab' || import.meta.env.REACT_APP_ENVIRONMENT === 'staging') {
    yFilesLicense = {

        company: 'MYNR Product Mining GmbH',
        date: '02/03/2025',
        developer: 'Rodion Orlinskiy (developer@mynr.io)',
        distribution: true,
        domains: [
            'mynr.io'
        ],
        expires: '12/16/2025',
        fileSystemAllowed: false,
        licensefileversion: '1.1',
        localhost: false,
        oobAllowed: false,
        package: 'complete',
        product: 'yFiles for HTML',
        type: 'singledeveloper',
        version: '2.6',
        key: '9411cce4a38984a28592cc2521c59ee5a92a6aff'


        // comment: 'c0d6f592-60c0-45a1-9e1e-0011e16586f9',
        // date: '11/15/2023',
        // distribution: false,
        // domains: [
        //     '*'
        // ],
        // expires: '01/15/2024',
        // fileSystemAllowed: true,
        // licensefileversion: '1.1',
        // localhost: true,
        // oobAllowed: true,
        // package: 'complete',
        // product: "yFiles for HTML",
        // type: 'eval',
        // version: '2.6',
        // watermark: 'yFiles HTML Evaluation License (expires in ${license-days-remaining} days)',
        // key: 'c70ff5277a16870719a6ee7514d3ce3aaa997521'
    };
} else {
    yFilesLicense = {
        company: 'MYNR Product Mining GmbH',
        date: '02/03/2025',
        developer: 'Rodion Orlinskiy (developer@mynr.io)',
        distribution: false,
        domains: [
            '*'
        ],
        expires: '12/16/2025',
        fileSystemAllowed: true,
        licensefileversion: '1.1',
        localhost: true,
        oobAllowed: true,
        package: 'complete',
        product: 'yFiles for HTML',
        type: 'singledeveloper',
        version: '2.6',
        watermark: 'yFiles HTML Development License',
        key: 'ea5cb6baf2bba93d6e718cf34c22cdec84dbf7f9'

        // comment: 'c0d6f592-60c0-45a1-9e1e-0011e16586f9',
        // date: '11/15/2023',
        // distribution: false,
        // domains: [
        //     '*'
        // ],
        // expires: '12/17/2024',
        // fileSystemAllowed: true,
        // licensefileversion: '1.1',
        // localhost: true,
        // oobAllowed: true,
        // package: 'complete',
        // product: "yFiles for HTML",
        // type: 'eval',
        // version: '2.6',
        // watermark: 'yFiles HTML Evaluation License (expires in ${license-days-remaining} days)',
        // key: 'c182e30b65756b5b4c0ef41b7641ee3a65eb926c'
    };
}

export { yFilesLicense };
