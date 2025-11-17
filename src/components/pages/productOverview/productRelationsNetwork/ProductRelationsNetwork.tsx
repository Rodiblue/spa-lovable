import React, { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { Popup } from "devextreme-react/popup";
import { DataGrid, Paging, Pager } from "devextreme-react/data-grid";
import { TextBox } from "devextreme-react/text-box";
import { Button } from "devextreme-react/button";
import { useDispatch, useSelector } from "react-redux";
import { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import { RootState } from "../../../../redux/reducers";
import { IProductOverviewRelationNetworkState } from "../../../../redux/reducers/productOverviewRelationNetwork.reducer";
import { productOverviewRelationNetworkActions } from "../../../../redux/actions";
import { _t } from "../../../../localization";
import styles from "./ProductRelationsNetwork.module.scss";
import TreeStructureIcon from "./../../../../assets/icons/product-overview/tree-structure-icon.svg?react";
import { IconButton } from "../../../templates/iconButton/iconButton";
import XIcon from "./../../../../assets/icons/x-icon.svg?react";
import { FunctionAnswer } from '../../../../redux/reducers/csFunction.reducer';
import { ICsFunction } from "../../../../models";
import { productOverviewRelationNetworkConstants } from '../../../../redux/actions';

export interface ProductRelationSelectionItem {
  uuid: string;
  productId: string;
  label?: string;
  data: Record<string, unknown>;
}

interface ProductRelationsNetworkProps {
  visible: boolean;
  onClose: () => void;
  selectedProducts: any[];
  onRemoveProduct?: (productId: string) => void;
}

export const ProductRelationsNetwork: React.FC<
  ProductRelationsNetworkProps
> = ({ visible, onClose, selectedProducts, onRemoveProduct }) => {
  const [selectedTab, setSelectedTab] = useState("products");
  const [searchTerm, setSearchTerm] = useState("");
  const [focusProductIds, setFocusProductIds] = useState<string[]>([]);

  // REDUX
  const dispatch = useDispatch<ThunkDispatch<RootState, unknown, UnknownAction>>();
  const selectedWorkspace = useSelector((state: RootState) => state.appData.selectedWorkspace);
  const isLoading = useSelector((state: RootState) => (state.productOverviewRelationNetwork as IProductOverviewRelationNetworkState).isLoading);
  const dataTableProducts: any[] = useSelector((state: RootState) => (state.productOverviewRelationNetwork as IProductOverviewRelationNetworkState).dataTableProducts);
  const dataTableCustomers: any[] = useSelector((state: RootState) => (state.productOverviewRelationNetwork as IProductOverviewRelationNetworkState).dataTableCustomers);
  const dataTableMaterials: any[] = useSelector((state: RootState) => (state.productOverviewRelationNetwork as IProductOverviewRelationNetworkState).dataTableMaterials);
  const dataTableSuppliers: any[] = useSelector((state: RootState) => (state.productOverviewRelationNetwork as IProductOverviewRelationNetworkState).dataTableSuppliers);

  const calculationTriggeredRef = useRef(false);
  const previousProductIdsRef = useRef<string[]>([]);

  const csWsFunctions: ICsFunction[] = useSelector(
    (state: RootState) => state.csFunctions.csWsFunctions
  );
  const productRelationNetworkFunc = useSelector(
    (state: RootState) =>
      (state.productOverviewRelationNetwork as IProductOverviewRelationNetworkState).productRelationNetworkFunc
  );
  const lastFunctionCall = useSelector(
    (state: RootState) => state.csFunctions.lastFunctionCall
  );

  // Set ProductRelationNetwork Function
  useEffect(() => {
    const func = csWsFunctions.find(
      (f: ICsFunction) => f.csFunctionCategoryId === 19
    );
    if (func && func.id !== productRelationNetworkFunc?.id) {
      dispatch(
        productOverviewRelationNetworkActions.updateProductRelationNetworkFunc(func)
      );
    }
  }, [csWsFunctions, productRelationNetworkFunc, dispatch]);

  // Trigger calculation, when popup opens OR when products change
  useEffect(() => {
    console.log('selectedProducts:', selectedProducts)

    const currentProductIds = selectedProducts.map(p =>
      String(p.productId || p.id || p.product_id || p.product_family_id || p._uuid || '')
    ).sort();

    const previousProductIds = previousProductIdsRef.current;
    const productsChanged = JSON.stringify(currentProductIds) !== JSON.stringify(previousProductIds);

    if (visible && selectedProducts.length > 0 && productRelationNetworkFunc && selectedWorkspace) {
      // Trigger calculation if:
      // 1. Never triggered before (!calculationTriggeredRef.current)
      // 2. Products have changed (productsChanged)
      if (!calculationTriggeredRef.current || productsChanged) {
        console.log('Triggering product relation network calculation...', {
          productsCount: selectedProducts.length,
          functionId: productRelationNetworkFunc.id,
          reason: !calculationTriggeredRef.current ? 'initial' : 'products changed'
        });

        calculationTriggeredRef.current = true;
        previousProductIdsRef.current = currentProductIds;

        dispatch(
          productOverviewRelationNetworkActions.triggerProductRelationNetworkCalculation(
            selectedProducts
          )
        );
      }
    }
    if (!visible) {
      calculationTriggeredRef.current = false;
      previousProductIdsRef.current = [];
    }
  }, [visible, selectedProducts, productRelationNetworkFunc, selectedWorkspace, dispatch]);

  // Wait for function to complete and wait
  useEffect(() => {
    console.log(lastFunctionCall.answer);
    console.log(productRelationNetworkFunc);
    console.log(lastFunctionCall.functionId);
      if (productRelationNetworkFunc) {
      console.log(productRelationNetworkFunc.id);
    }
    console.log(selectedWorkspace);


    if (
      lastFunctionCall.answer === FunctionAnswer.EXECUTED &&
      productRelationNetworkFunc &&
      lastFunctionCall.functionId === productOverviewRelationNetworkConstants.PRODUCT_RELATION_FUNCTION_ID &&
      selectedWorkspace
    ) {
      console.log('Product relation calculation completed, loading data...');

      setTimeout(() => {
        dispatch(
          productOverviewRelationNetworkActions.updateProductOverviewRelationNetworkData()
        );
      }, 1000);
    }
  }, [lastFunctionCall, productRelationNetworkFunc, selectedWorkspace, dispatch]);

  // Process selectedProducts to create a flat table structure
  const processedTableData = useMemo(() => {
    if (!Array.isArray(selectedProducts) || selectedProducts.length === 0) {
      return [];
    }

    const flatData: Record<string, unknown>[] = [];

    selectedProducts.forEach((item, index) => {
      if (!item || typeof item !== "object") {
        return;
      }

      // If the item itself is an array, process each element
      if (Array.isArray(item)) {
        item.forEach((subItem, subIndex) => {
          if (subItem && typeof subItem === "object") {
            flatData.push({
              _rowIndex: `${index}-${subIndex}`,
              _parentIndex: index,
              ...subItem,
            });
          }
        });
      } else {
        // If the item is an object, check if it has array properties
        const processedItem: Record<string, unknown> = {
          _rowIndex: index.toString(),
          ...item,
        };

        // Flatten array properties
        Object.keys(item).forEach((key) => {
          const value = item[key];
          if (Array.isArray(value)) {
            // If it's an array of objects, we'll create separate rows
            value.forEach((arrayItem, arrayIndex) => {
              if (arrayItem && typeof arrayItem === "object") {
                const flattenedRow: Record<string, unknown> = {
                  _rowIndex: `${index}-${key}-${arrayIndex}`,
                  _parentIndex: index,
                  _sourceKey: key,
                  ...arrayItem,
                };
                flatData.push(flattenedRow);
              }
            });
            // Remove the array property from the main item
            delete processedItem[key];
          }
        });

        // Only add the processed item if it has properties other than _rowIndex
        if (Object.keys(processedItem).length > 1) {
          flatData.push(processedItem);
        }
      }
    });

    return flatData;
  }, [selectedProducts]);

  // Determine which data source to use based on selectedTab
  const tableData = useMemo(() => {
    if (selectedTab === "products" && Array.isArray(dataTableProducts) && dataTableProducts.length > 0) {
      return dataTableProducts;
    }
    if (selectedTab === "customers" && Array.isArray(dataTableCustomers) && dataTableCustomers.length > 0) {
      return dataTableCustomers;
    }
    if (selectedTab === "materials" && Array.isArray(dataTableMaterials) && dataTableMaterials.length > 0) {
      return dataTableMaterials;
    }
    if (selectedTab === "suppliers" && Array.isArray(dataTableSuppliers) && dataTableSuppliers.length > 0) {
      return dataTableSuppliers;
    }
    return [];
  }, [selectedTab, dataTableProducts, dataTableCustomers, processedTableData]);

  // Generate columns from table data
  const processedTableColumns = useMemo(() => {
    if (tableData.length === 0) {
      return [];
    }

    const firstRow = tableData[0];
    const columns = Object.keys(firstRow)
      .filter((key) => !key.startsWith("_"))
      .map((key) => ({
        dataField: key,
        caption: key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      }));

    return columns;
  }, [tableData]);


  useEffect(() => {
    // Extract IDs from selectedProducts (handle both old and new structure)
    const latestIds: string[] = [];
    selectedProducts.forEach((item) => {
      if (item && typeof item === "object") {
        const id = item.productId || item.id || item.product_id || item.product_family_id || item._uuid || '';
        if (id) {
          latestIds.push(String(id));
        }
      }
    });
    setFocusProductIds((previous) => {
      const preserved = previous.filter((id) => latestIds.includes(id));
      const additions = latestIds.filter((id) => !previous.includes(id));
      return [...preserved, ...additions];
    });
  }, [selectedProducts]);

  /*   // Fetch data when popup becomes visible
    useEffect(() => {
      if (visible && selectedWorkspace !== undefined && !isLoading) {
        dispatch(productOverviewRelationNetworkActions.updateProductOverviewRelationNetworkData());
      }
    }, [visible, selectedWorkspace, dispatch, isLoading]); */

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      return selectedProducts;
    }
    return selectedProducts.filter((product) => {
      if (!product || typeof product !== "object") {
        return false;
      }
      const id = String(product.productId || product.id || product.product_id || product.product_family_id || product._uuid || '');
      const label = String(product.label || product.name || product.description || "");
      const idMatch = id.toLowerCase().includes(term);
      const labelMatch = label.toLowerCase().includes(term);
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

    // Reset calculation trigger to allow recalculation
    calculationTriggeredRef.current = false;

    if (onRemoveProduct) {
      onRemoveProduct(productId);
    }
  }, [onRemoveProduct]);

  const focusProducts = useMemo(
    () =>
      focusProductIds.filter((id) =>
        selectedProducts.some((product) => {
          if (!product || typeof product !== "object") {
            return false;
          }
          const productId = String(product.productId || product.id || product.product_id || product.product_family_id || product._uuid || "");
          return productId === id;
        })
      ),
    [focusProductIds, selectedProducts]
  );


  // taken from the OverviewPage
  const TableLoader = React.useMemo(() => {
    if (isLoading) {
      return (
        <div className={styles['loading-space']}>
          <div className={styles['loader-container']}>
            <div className={styles['loading-text']}>Loading</div>
            <div className={styles['loading-line-one']}></div>
            <div className={styles['loading-line-two']}></div>
          </div>
        </div>
      );
    }
    else {
      return (<></>);
    }
  }, [isLoading]);

  const productsCount = useMemo(
    () => Array.isArray(dataTableProducts) ? dataTableProducts.length : 0, [dataTableProducts]);
  const customersCount = useMemo(
    () => Array.isArray(dataTableCustomers) ? dataTableCustomers.length : 0, [dataTableCustomers]);
  const materialsCount = useMemo(
    () => Array.isArray(dataTableMaterials) ? dataTableMaterials.length : 0, [dataTableMaterials]);
  const suppliersCount = useMemo(
    () => Array.isArray(dataTableSuppliers) ? dataTableSuppliers.length : 0, [dataTableSuppliers]);

  const tabs = useMemo(() => {
    const allTabs = [
      { key: "products", label: `Products (${productsCount})`, count: productsCount },
      { key: "customers", label: `Customers (${customersCount})`, count: customersCount },
      { key: "materials", label: `Materials (${materialsCount})`, count: materialsCount },
      { key: "suppliers", label: `Suppliers (${suppliersCount})`, count: suppliersCount },
    ];

    return allTabs.filter(tab => tab.count > 0); // return only tabs that have content
  }, [productsCount, customersCount, materialsCount, suppliersCount]);


  return (
    <Popup
      visible={visible}
      onHiding={onClose}
      dragEnabled={false}
      showTitle={false}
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
                    className={`${styles["tab-button"]}${selectedTab === tab.key ? ` ${styles["selected"]}` : ""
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
            {false && (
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
                    filteredProducts.map((product, index) => {
                      if (!product || typeof product !== "object") {
                        return null;
                      }
                      const productId = String(product.productId || product.product_id || product.id || product._uuid || index);
                      const label = String(product.label || product.name || product.description || "");
                      const uuid = product.uuid || product._uuid || index;
                      const isFocused = focusProductIds.includes(productId);
                      return (
                        <div
                          key={uuid}
                          className={`${styles["prn-product-item"]} ${isFocused ? styles["selected"] : ""
                            }`}
                          onClick={() => toggleFocusProduct(productId)}
                        >
                          <div className={styles["prn-product-info"]}>
                            <span className={styles["prn-product-name"]}>
                              {productId}
                            </span>
                            {label && label !== productId && (
                              <span className={styles["prn-product-label"]}>
                                {label}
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
            )}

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
                              disabled={isLoading}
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
                      <span className={styles["prn-total-count"]}>{tableData.length}</span>
                    </div>
                  </div>
                </div>

                <div className={styles["prn-table-container"]}>
                  {TableLoader}
                  {tableData.length === 0 ? (
                    <div className={styles["prn-empty-table"]}>
                    </div>
                  ) : (
                    <DataGrid
                      key="product-relations-datagrid"
                      dataSource={tableData}
                      columns={processedTableColumns}
                      showBorders
                      showRowLines
                      showColumnLines
                      columnAutoWidth
                      width="100%"
                      className={styles["prn-data-grid"]}
                    >
                      <Paging defaultPageSize={20} />
                      <Pager
                        visible
                        showPageSizeSelector
                        showInfo
                        showNavigationButtons
                        allowedPageSizes={[10, 20, 50]}
                      />
                    </DataGrid>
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
