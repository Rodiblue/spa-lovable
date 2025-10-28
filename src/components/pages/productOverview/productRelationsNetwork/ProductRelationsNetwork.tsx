import React from 'react';
import { Popup } from 'devextreme-react/popup';
import { _t } from '../../../../localization';

interface ProductRelationsNetworkProps {
    visible: boolean;
    onClose: () => void;
}

export const ProductRelationsNetwork: React.FC<ProductRelationsNetworkProps> = ({ visible, onClose }) => {
    return (
        <Popup
            visible={visible}
            onHiding={onClose}
            dragEnabled={false}
            showTitle={true}
            title={_t('product_relations_network.title')}
            width={800}
            height={600}
            showCloseButton={true}
        >
            <div style={{ padding: '20px' }}>
                <h3>Product Relations Network</h3>
                <p>This popup will display the product relations network visualization.</p>
                <p>Content for the product relations network will be implemented here.</p>
            </div>
        </Popup>
    );
};

export default ProductRelationsNetwork;


