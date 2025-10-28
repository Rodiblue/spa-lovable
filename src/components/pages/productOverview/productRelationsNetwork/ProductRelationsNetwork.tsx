import React, { useState } from 'react';
import { Popup } from 'devextreme-react/popup';
import { DataGrid } from 'devextreme-react/data-grid';
import { TextBox } from 'devextreme-react/text-box';
import { Button } from 'devextreme-react/button';
import { _t } from '../../../../localization';
import './ProductRelationsNetwork.scss';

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
    const [focusProducts, setFocusProducts] = useState<string[]>(['P5', 'P6']);

    const handleProductToggle = (productId: string) => {
        setProducts(prev => 
            prev.map(p => 
                p.id === productId ? { ...p, selected: !p.selected } : p
            )
        );
    };

    const removeFocusProduct = (productId: string) => {
        setFocusProducts(prev => prev.filter(id => id !== productId));
    };

    const selectedProducts = products.filter(p => p.selected);
    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        {
            dataField: 'entity',
            caption: _t('product_relations_network.entity'),
            width: 150,
            cellTemplate: (cellData: any) => (
                <a href="#" style={{ color: '#0078d4', textDecoration: 'underline' }}>
                    {cellData.value}
                </a>
            )
        },
        {
            dataField: 'linkedProduct',
            caption: _t('product_relations_network.linked_product'),
            width: 120
        },
        {
            dataField: 'impactMetric',
            caption: _t('product_relations_network.impact_metric'),
            width: 120
        },
        {
            dataField: 'before',
            caption: _t('product_relations_network.before'),
            width: 100,
            dataType: 'number' as const
        },
        {
            dataField: 'after',
            caption: _t('product_relations_network.after'),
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
            className="product-relations-network-popup"
        >
            <div className="product-relations-network">
                {/* Header */}
                <div className="prn-header">
                    <div className="prn-title-section">
                        <div className="prn-icon">🔗</div>
                        <div>
                            <h2 className="prn-title">{_t('product_relations_network.title')}</h2>
                            <p className="prn-subtitle">{_t('product_relations_network.subtitle', selectedProducts.length.toString())}</p>
                        </div>
                    </div>
                    <button 
                        className="prn-close-btn"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>

                {/* Tabs */}
                <div className="prn-tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.key}
                            className={`prn-tab ${selectedTab === tab.key ? 'active' : ''}`}
                            onClick={() => setSelectedTab(tab.key)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Main Content */}
                <div className="prn-content">
                    {/* Left Panel */}
                    <div className="prn-left-panel">
                        <h3 className="prn-panel-title">{_t('product_relations_network.selected_products')}</h3>
                        <div className="prn-search-container">
                            <TextBox
                                value={searchTerm}
                                onValueChanged={(e) => setSearchTerm(e.value)}
                                placeholder={_t('product_relations_network.search')}
                                showClearButton={true}
                                className="prn-search-input"
                            />
                        </div>
                        <div className="prn-product-list">
                            {filteredProducts.map(product => (
                                <div
                                    key={product.id}
                                    className={`prn-product-item ${product.selected ? 'selected' : ''}`}
                                    onClick={() => handleProductToggle(product.id)}
                                >
                                    <span className="prn-product-name">{product.name}</span>
                                    {product.selected && (
                                        <span className="prn-check-icon">✓</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Panel */}
                    <div className="prn-right-panel">
                        <div className="prn-controls">
                            <div className="prn-focus-filter">
                                <span className="prn-filter-label">{_t('product_relations_network.focus')}</span>
                                <div className="prn-focus-chips">
                                    {focusProducts.map(productId => (
                                        <div key={productId} className="prn-focus-chip">
                                            <span>{productId}</span>
                                            <button
                                                className="prn-chip-remove"
                                                onClick={() => removeFocusProduct(productId)}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="prn-export-section">
                                <Button
                                    text={_t('product_relations_network.export')}
                                    icon="download"
                                    type="default"
                                    className="prn-export-btn"
                                />
                                <div className="prn-total-items">
                                    {_t('product_relations_network.total_items')} <span className="prn-total-count">72</span>
                                </div>
                            </div>
                        </div>

                        <div className="prn-table-container">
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
                                className="prn-data-grid"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </Popup>
    );
};

export default ProductRelationsNetwork;


