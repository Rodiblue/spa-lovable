export type PropertyType = 'String' | 'Integer' | 'Numeric' | 'DateTime' | 'Date' | 'Guid' | 'NULL';

export type PropertyUnit = 'Standard' | 'Unit' | 'Euro' | 'USD';

export type SystemType = 'System.String' | 'System.Integer' | 'System.Double' | 'System.DateTime' | 'System.Date' | 'System.Guid';


export const propertyType2SystemType = (type: PropertyType): SystemType => {
    switch (type) {
        case 'String':
            return 'System.String';
        case 'Integer':
            return 'System.Integer';
        case 'Numeric':
            return 'System.Double';
        case 'DateTime':
            return 'System.DateTime';
        case 'Date':
            return 'System.Date';
        case 'Guid':
            return 'System.Guid';
        default:
            return 'System.String';
    }
};