import React, { useState } from 'react';
import { Popup } from 'devextreme-react/popup';
import { DataGrid } from 'devextreme-react/data-grid';
import { TextBox } from 'devextreme-react/text-box';
import { Button } from 'devextreme-react/button';
import { _t } from '../../../../localization';
import styles from './ProductRelationsNetwork.module.scss';
import TreeStructureIcon from './../../../../assets/icons/product-overview/tree-structure-icon.svg?react';
import { IconButton } from '../../../templates/iconButton/iconButton';
import XIcon from './../../../../assets/icons/x-icon.svg?react';

interface ProductRelationsNetworkProps {
    visible: boolean;
    onClose: () => void;
}

interface Product {
    id: string;
    name: string;
    selected: boolean;
}

interface TableData {
    entity: string;
    linkedProduct: string;
    impactMetric: string;
    before: number;
    after: number;
}

const mockProducts: Product[] = [
    { id: 'P1', name: 'P1', selected: false },
    { id: 'P2', name: 'P2', selected: false },
    { id: 'P3', name: 'P3', selected: false },
    { id: 'P4', name: 'P4', selected: false },
    { id: 'P5', name: 'P5', selected: true },
    { id: 'P6', name: 'P6', selected: true },
];

const mockTableData: TableData[] = [
    { entity: '3411_c', linkedProduct: 'P5', impactMetric: 'Revenue', before: 3.9, after: 4.6 },
    { entity: '100815_c', linkedProduct: 'P6', impactMetric: 'Revenue', before: 2.5, after: 3.1 },
    { entity: '67038_c', linkedProduct: 'P5', impactMetric: 'Revenue', before: 2.1, after: 2.6 },
    { entity: '113514_c', linkedProduct: 'P6', impactMetric: 'Revenue', before: 3.5, after: 3.6 },
    { entity: '12012_c', linkedProduct: 'P5', impactMetric: 'Revenue', before: 4.1, after: 5.0 },
    { entity: '17019_c', linkedProduct: 'P6', impactMetric: 'Revenue', before: 3.3, after: 3.9 },
    { entity: '17829_c', linkedProduct: 'P5', impactMetric: 'Revenue', before: 3.1, after: 4.2 },
];

const tabs = [
    { key: 'products', label: 'Products (6)', count: 6 },
    { key: 'customers', label: 'Customers (72)', count: 72 },
    { key: 'materials', label: 'Materials (654)', count: 654 },
    { key: 'suppliers', label: 'Suppliers (78)', count: 78 },
];

export const ProductRelationsNetwork: React.FC<ProductRelationsNetworkProps> = ({ visible, onClose }) => {
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const [selectedTab, setSelectedTab] = useState('customers');
    const [searchTerm, setSearchTerm] = useState('');
    const focusProducts = products.filter(p => p.selected).map(p => p.id);

    const handleProductToggle = (productId: string) => {
        setProducts(prev => 
            prev.map(p => 
                p.id === productId ? { ...p, selected: !p.selected } : p
            )
        );
    };

    const removeFocusProduct = (productId: string) => {
        setProducts(prev => 
            prev.map(p => 
                p.id === productId ? { ...p, selected: false } : p
            )
        );
    };

    const selectedProducts = products.filter(p => p.selected);
    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        {
            dataField: 'entity',
            caption: _t('product_relations_entity'),
            width: 150,
            cellTemplate: (cellData: any) => (
                <a href="#" style={{ color: '#0078d4', textDecoration: 'underline' }}>
                    {cellData.value}
                </a>
            )
        },
        {
            dataField: 'linkedProduct',
            caption: _t('product_relations_linked_product'),
            width: 120
        },
        {
            dataField: 'impactMetric',
            caption: _t('product_relations_impact_metric'),
            width: 120
        },
        {
            dataField: 'before',
            caption: _t('product_relations_before'),
            width: 100,
            dataType: 'number' as const
        },
        {
            dataField: 'after',
            caption: _t('product_relations_after'),
            width: 100,
            dataType: 'number' as const
        }
    ];

    return (
        <Popup
            visible={visible}
            onHiding={onClose}
            dragEnabled={false}
            showTitle={false}
            width={980}
            height={600}
            showCloseButton={true}
            focusStateEnabled={false}
            className={styles['product-relations-network-popup']}
        >
            <div className={styles['product-relations-network']}>
                {/* Header */}
                <div className={styles['prn-header']}>
                    <div className={styles['prn-title-section']}>
                        <div className={styles['prn-icon']}><TreeStructureIcon/></div>
                        <div className={styles['prn-title-subtitle']}>
                            <h6 className={styles['prn-title']}>{_t('product_relations_title')}</h6>
                            <div className={`${styles['prn-subtitle']} 'h8'`}>{_t('product_relations_subtitle', selectedProducts.length.toString())}</div>
                        </div>
                    </div>
                    <IconButton
                        icon={<XIcon/>}
                        onClick={onClose}
                        className={styles['prn-close-btn']}
                        buttonStyle='tertiary'
                        buttonSize='XXS'
                    />
                </div>

                {/* Content Section */}
                <div className={styles['prn-content-section']}>
                    {/* Tabs */}
                    <div className={styles['prn-tabs']}>
                        <div className={styles['content-row']}>
                            <div className={styles['content']}>
                                {tabs.map(tab => (
                                    <button
                                        key={tab.key}
                                        className={`${styles['tab-button']}${selectedTab === tab.key ? ` ${styles['selected']}` : ''}`}
                                        onClick={() => setSelectedTab(tab.key)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <Button
                            text={_t('product_relations_export')}
                            icon="download"
                            type="default"
                            className={styles['prn-export-btn']}
                        />
                    </div>

                    {/* Main Content */}
                    <div className={styles['prn-content']}>
                        {/* Left Panel */}
                        <div className={styles['prn-left-panel']}>
                            <h3 className={styles['prn-panel-title']}>{_t('product_relations_selected_products')}</h3>
                            <div className={styles['prn-search-container']}>
                                <TextBox
                                    value={searchTerm}
                                    onValueChanged={(e) => setSearchTerm(e.value)}
                                    placeholder={_t('product_relations_search')}
                                    showClearButton={true}
                                    className={styles['prn-search-input']}
                                />
                            </div>
                            <div className={styles['prn-product-list']}>
                                {filteredProducts.map(product => (
                                    <div
                                        key={product.id}
                                        className={`${styles['prn-product-item']} ${product.selected ? styles['selected'] : ''}`}
                                        onClick={() => handleProductToggle(product.id)}
                                    >
                                        <span className={styles['prn-product-name']}>{product.name}</span>
                                        {product.selected && (
                                            <span className={styles['prn-check-icon']}>✓</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Panel */}
                        <div className={styles['prn-right-panel']}>
                            <div className={styles['prn-controls']}>
                                <div className={styles['prn-focus-filter']}>
                                    <span className={styles['prn-filter-label']}>{_t('product_relations_focus')}</span>
                                    <div className={styles['prn-focus-chips']}>
                                        {focusProducts.map(productId => (
                                            <div key={productId} className={styles['prn-focus-chip']}>
                                                <span>{productId}</span>
                                                <button
                                                    className={styles['prn-chip-remove']}
                                                    onClick={() => removeFocusProduct(productId)}
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles['prn-export-section']}>
                                    <div className={styles['prn-total-items']}>
                                        {_t('product_relations_total_items')} <span className={styles['prn-total-count']}>72</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles['prn-table-container']}>
                                <DataGrid
                                    dataSource={mockTableData}
                                    columns={columns}
                                    showBorders={true}
                                    showRowLines={true}
                                    showColumnLines={true}
                                    columnAutoWidth={false}
                                    scrolling={{ mode: 'virtual' }}
                                    paging={{ pageSize: 20 }}
                                    pager={{
                                        visible: true,
                                        allowedPageSizes: [10, 20, 50],
                                        showPageSizeSelector: true,
                                        showInfo: true,
                                        showNavigationButtons: true
                                    }}
                                    className={styles['prn-data-grid']}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Popup>
    );
};

export default ProductRelationsNetwork;


