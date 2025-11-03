import React, { useState, useMemo, useCallback, useEffect } from "react";
import { Popup } from "devextreme-react/popup";
import { DataGrid } from "devextreme-react/data-grid";
import { TextBox } from "devextreme-react/text-box";
import { Button } from "devextreme-react/button";
import { _t } from "../../../../localization";
import styles from "./ProductRelationsNetwork.module.scss";
import TreeStructureIcon from "./../../../../assets/icons/product-overview/tree-structure-icon.svg?react";
import { IconButton } from "../../../templates/iconButton/iconButton";
import XIcon from "./../../../../assets/icons/x-icon.svg?react";

export interface ProductRelationSelectionItem {
  uuid: string;
  productId: string;
  label?: string;
  data: Record<string, unknown>;
}

interface ProductRelationsNetworkProps {
  visible: boolean;
  onClose: () => void;
  selectedProducts: ProductRelationSelectionItem[];
}

export const ProductRelationsNetwork: React.FC<
  ProductRelationsNetworkProps
> = ({ visible, onClose, selectedProducts }) => {
  const [selectedTab, setSelectedTab] = useState("products");
  const [searchTerm, setSearchTerm] = useState("");

  const [focusProductIds, setFocusProductIds] = useState<string[]>([]);

  useEffect(() => {
    const latestIds = selectedProducts.map((item) => item.productId);
    setFocusProductIds((previous) => {
      const preserved = previous.filter((id) => latestIds.includes(id));
      const additions = latestIds.filter((id) => !previous.includes(id));
      return [...preserved, ...additions];
    });
  }, [selectedProducts]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      return selectedProducts;
    }
    return selectedProducts.filter((product) => {
      const idMatch = product.productId.toLowerCase().includes(term);
      const labelMatch = product.label
        ? product.label.toLowerCase().includes(term)
        : false;
      return idMatch || labelMatch;
    });
  }, [selectedProducts, searchTerm]);

  const toggleFocusProduct = useCallback((productId: string) => {
    setFocusProductIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  }, []);

  const removeFocusProduct = useCallback((productId: string) => {
    setFocusProductIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const focusProducts = useMemo(
    () =>
      focusProductIds.filter((id) =>
        selectedProducts.some((product) => product.productId === id)
      ),
    [focusProductIds, selectedProducts]
  );

  const tableColumns = useMemo(() => {
    if (selectedProducts.length === 0) {
      return [] as { dataField: string; caption: string }[];
    }
    const sample = selectedProducts[0].data || {};
    return Object.keys(sample)
      .filter((key) => key !== "_uuid")
      .map((key) => ({
        dataField: key,
        caption: key.replace(/_/g, " "),
      }));
  }, [selectedProducts]);

  const tableDataSource = useMemo(
    () =>
      selectedProducts.map((product) => ({
        _uuid: product.uuid,
        ...product.data,
      })),
    [selectedProducts]
  );

  const tabs = useMemo(
    () => [
      { key: "products", label: `Products (${selectedProducts.length})` },
      { key: "customers", label: "Customers (72)" },
      { key: "materials", label: "Materials (654)" },
      { key: "suppliers", label: "Suppliers (78)" },
    ],
    [selectedProducts.length]
  );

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
      className={styles["product-relations-network-popup"]}
    >
      <div className={styles["product-relations-network"]}>
        {/* Header */}
        <div className={styles["prn-header"]}>
          <div className={styles["prn-title-section"]}>
            <div className={styles["prn-icon"]}>
              <TreeStructureIcon />
            </div>
            <div className={styles["prn-title-subtitle"]}>
              <h6 className={styles["prn-title"]}>
                {_t("product_relations_title")}
              </h6>
              <div className={`${styles["prn-subtitle"]} 'h8'`}>
                {_t(
                  "product_relations_subtitle",
                  selectedProducts.length.toString()
                )}
              </div>
            </div>
          </div>
          <IconButton
            icon={<XIcon />}
            onClick={onClose}
            className={styles["prn-close-btn"]}
            buttonStyle="tertiary"
            buttonSize="XXS"
          />
        </div>

        {/* Content Section */}
        <div className={styles["prn-content-section"]}>
          {/* Tabs */}
          <div className={styles["prn-tabs"]}>
            <div className={styles["content-row"]}>
              <div className={styles["content"]}>
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    className={`${styles["tab-button"]}${
                      selectedTab === tab.key ? ` ${styles["selected"]}` : ""
                    }`}
                    onClick={() => setSelectedTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            <Button
              text={_t("product_relations_export")}
              icon="download"
              type="default"
              className={styles["prn-export-btn"]}
            />
          </div>

          {/* Main Content */}
          <div className={styles["prn-content"]}>
            {/* Left Panel */}
            <div className={styles["prn-left-panel"]}>
              <h3 className={styles["prn-panel-title"]}>
                {_t("product_relations_selected_products")}
              </h3>
              <div className={styles["prn-search-container"]}>
                <TextBox
                  value={searchTerm}
                  onValueChanged={(e) => setSearchTerm(e.value)}
                  placeholder={_t("product_relations_search")}
                  showClearButton={true}
                  className={styles["prn-search-input"]}
                />
              </div>
              <div className={styles["prn-product-list"]}>
                {filteredProducts.length === 0 ? (
                  <div className={styles["prn-empty-state"]}>
                    No products selected yet
                  </div>
                ) : (
                  filteredProducts.map((product) => {
                    const isFocused = focusProductIds.includes(product.productId);
                    return (
                      <div
                        key={product.uuid}
                        className={`${styles["prn-product-item"]} ${
                          isFocused ? styles["selected"] : ""
                        }`}
                        onClick={() => toggleFocusProduct(product.productId)}
                      >
                        <div className={styles["prn-product-info"]}>
                          <span className={styles["prn-product-name"]}>
                            {product.productId}
                          </span>
                          {product.label && product.label !== product.productId && (
                            <span className={styles["prn-product-label"]}>
                              {product.label}
                            </span>
                          )}
                        </div>
                        {isFocused && (
                          <span className={styles["prn-check-icon"]}>✓</span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Panel */}
            <div className={styles["prn-controls"]}>
              <div className={styles["prn-right-panel-cover"]}>
                <div className={styles["prn-right-panel"]}>
                  <div className={styles["prn-focus-filter"]}>
                    <span className={styles["prn-filter-label"]}>
                      {_t("product_relations_focus")}
                    </span>
                    <div className={styles["prn-focus-chips"]}>
                      {focusProducts.length === 0 ? (
                        <div className={styles["prn-focus-placeholder"]}>
                          No focus selection
                        </div>
                      ) : (
                        focusProducts.map((productId) => (
                          <div
                            key={productId}
                            className={styles["prn-focus-chip"]}
                          >
                            <span>{productId}</span>
                            <button
                              className={styles["prn-chip-remove"]}
                              onClick={(event) => {
                                event.stopPropagation();
                                removeFocusProduct(productId);
                              }}
                            >
                              ×
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  <div className={styles["prn-export-section"]}>
                    <div className={styles["prn-total-items"]}>
                      {_t("product_relations_total_items")}{" "}
                      <span className={styles["prn-total-count"]}>72</span>
                    </div>
                  </div>
                </div>

                <div className={styles["prn-table-container"]}>
                  {selectedProducts.length === 0 ? (
                    <div className={styles["prn-empty-table"]}>
                      No product data available for the current selection
                    </div>
                  ) : (
                    <DataGrid
                      key="product-relations-datagrid"
                      dataSource={tableDataSource}
                      columns={tableColumns}
                      showBorders={true}
                      showRowLines={true}
                      showColumnLines={true}
                      columnAutoWidth={true}
                      width="100%"
                      keyExpr="_uuid"
                      scrolling={{ mode: "virtual" }}
                      paging={{ pageSize: 20 }}
                      repaintChangesOnly={true}
                      pager={{
                        visible: true,
                        allowedPageSizes: [10, 20, 50],
                        showPageSizeSelector: true,
                        showInfo: true,
                        showNavigationButtons: true,
                      }}
                      className={styles["prn-data-grid"]}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Popup>
  );
};

export default ProductRelationsNetwork;
