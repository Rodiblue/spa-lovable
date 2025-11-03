import React, { useState, useMemo, useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { Popup } from "devextreme-react/popup";
import { DataGrid } from "devextreme-react/data-grid";
import { TextBox } from "devextreme-react/text-box";
import { Button } from "devextreme-react/button";
import { _t } from "../../../../localization";
import styles from "./ProductRelationsNetwork.module.scss";
import TreeStructureIcon from "./../../../../assets/icons/product-overview/tree-structure-icon.svg?react";
import { IconButton } from "../../../templates/iconButton/iconButton";
import XIcon from "./../../../../assets/icons/x-icon.svg?react";
import { productRelationNetworkService } from "../../../../services";
import { RootState } from "../../../../redux/reducers";
import { ICsFunction } from "../../../../models/csFunction";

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

  // API Data States
  const [isLoadingApiData, setIsLoadingApiData] = useState(false);
  const [apiTableData, setApiTableData] = useState<Record<string, unknown>[]>(
    []
  );
  const [apiTableColumns, setApiTableColumns] = useState<
    { dataField: string; caption: string }[]
  >([]);
  const [apiError, setApiError] = useState<string | null>(null);

  // Redux selectors
  const selectedWorkspace = useSelector(
    (state: RootState) => state.appData.selectedWorkspace
  );
  const currentUser = useSelector(
    (state: RootState) => state.authentication.user
  );
  
  // Try multiple paths for csFunctions in Redux
  const csFunctions = useSelector(
    (state: RootState) => 
      state.csFunctions?.csWsFunctions || 
      state.csFunctions?.functions || 
      undefined
  );
  
  const productRelationFunction: ICsFunction | undefined = csFunctions?.find(
    (fn: ICsFunction) => fn.name === "product_relation_network"
  );

  // Fetch API data when selectedProducts change
  useEffect(() => {
    const fetchProductRelationData = async () => {
      if (selectedProducts.length === 0) {
        setApiTableData([]);
        setApiTableColumns([]);
        return;
      }

      // Convert selectedProducts to API format
      // Map each selected product to the required format
      const selectedObjects: Array<Record<string, string>> = selectedProducts.map(
        (product) => {
          // Determine the object type based on product data
          // Default to "dim_product" if type is not specified
          const objectType = (product.data?.type as string) || 
                           (product.data?.table_name as string) || 
                           "dim_product";
          
          return {
            [product.productId]: objectType
          };
        }
      );

      console.log("=== Converting Selected Products ===");
      console.log("Input selectedProducts:", selectedProducts);
      console.log("Output selectedObjects:", selectedObjects);
      console.log("Number of selected objects:", selectedObjects.length);

      // Debug CS Functions
      console.log("=== CS Functions Debug ===");
      console.log("csFunctions from Redux:", csFunctions);
      console.log("Is csFunctions an array?", Array.isArray(csFunctions));
      
      if (csFunctions && Array.isArray(csFunctions) && csFunctions.length > 0) {
        console.log(`Found ${csFunctions.length} functions in Redux`);
        console.log("Available functions:");
        csFunctions.forEach((fn: ICsFunction, index: number) => {
          console.log(`  ${index + 1}. Name: "${fn.name}", ID: ${fn.id}, Category: ${fn.csFunctionCategoryId || 'N/A'}`);
        });
      } else {
        console.warn("No CS Functions available in Redux!");
        console.warn("Redux state csFunctions:", csFunctions);
      }
      
      console.log("productRelationFunction found?", productRelationFunction ? "YES" : "NO");
      if (productRelationFunction) {
        console.log("Function details:", {
          id: productRelationFunction.id,
          name: productRelationFunction.name,
          category: productRelationFunction.csFunctionCategoryId
        });
      }

      // Prepare function call parameters
      // Use hardcoded fallback values if function not found in Redux
      const functionId = productRelationFunction?.id || "cd730c3c-6a99-4c32-b071-daf99d083d13";
      const functionCategory = productRelationFunction?.csFunctionCategoryId || 19;
      const userId = currentUser?.id || "";
      const workspaceId = selectedWorkspace?.id || "";

      console.log("=== Using Parameters ===");
      console.log("Function ID:", functionId, productRelationFunction?.id ? "(from Redux)" : "(fallback)");
      console.log("Function Category:", functionCategory, productRelationFunction?.csFunctionCategoryId ? "(from Redux)" : "(fallback)");
      console.log("User ID:", userId || "MISSING!");
      console.log("Workspace ID:", workspaceId || "MISSING!");

      // Validation
      if (!userId || !workspaceId) {
        console.error("Missing required data:", { userId, workspaceId });
        setApiError("User or workspace not available");
        return;
      }

      setIsLoadingApiData(true);
      setApiError(null);

      // Log the POST request details
      console.log("=== Product Relations Network API Call ===");
      console.log(
        "POST Request URL:",
        `${
          import.meta.env.VITE_API_BASE_URL
        }ProductRelationNetwork/product_relation_network_call`
      );
      console.log("POST Request Body:", {
        function_id: functionId,
        function_category: functionCategory,
        user_id: userId,
        workspace_id: workspaceId,
        function_parameters: {
          selected_objects: JSON.stringify(selectedObjects),
        },
      });
      console.log("Selected Objects:", selectedObjects);

      try {
        const result =
          await productRelationNetworkService.getProductRelationNetwork(
            functionId,
            functionCategory,
            userId,
            workspaceId,
            selectedObjects
          );

        console.log("=== API Response ===");
        console.log("Full Result:", result);
        console.log("Success:", result.success);
        console.log("Data:", result.data);
        console.log("Errors:", result.errors);

        if (result.success && result.data) {
          // Process the API response
          console.log("Processing API data...");

          // Assuming the API returns an array of objects
          if (Array.isArray(result.data)) {
            console.log("Data is an array with", result.data.length, "items");
            console.log("First item:", result.data[0]);
            setApiTableData(result.data);

            // Generate columns from the first row
            if (result.data.length > 0) {
              const firstRow = result.data[0];
              const columns = Object.keys(firstRow).map((key) => ({
                dataField: key,
                caption: key.replace(/_/g, " "),
              }));
              console.log("Generated columns:", columns);
              setApiTableColumns(columns);
            }
          } else if (typeof result.data === "object") {
            console.log("Data is an object:", Object.keys(result.data));
            // If the API returns an object with a data property
            const dataArray = result.data.data ||
              result.data.results || [result.data];
            console.log("Extracted array with", dataArray.length, "items");
            console.log("First item:", dataArray[0]);
            setApiTableData(dataArray);

            if (dataArray.length > 0) {
              const firstRow = dataArray[0];
              const columns = Object.keys(firstRow).map((key) => ({
                dataField: key,
                caption: key.replace(/_/g, " "),
              }));
              console.log("Generated columns:", columns);
              setApiTableColumns(columns);
            }
          }
        } else {
          const errorMsg = Array.isArray(result.errors)
            ? result.errors.join(", ")
            : result.errors || "Failed to fetch data";
          console.error("API call failed:", errorMsg);
          setApiError(errorMsg);
          console.error("API Error:", result.errors);
        }
      } catch (error) {
        console.error("=== Exception in fetchProductRelationData ===");
        console.error("Error:", error);
        setApiError("An error occurred while fetching data");
        console.error("Error fetching product relation data:", error);
      } finally {
        setIsLoadingApiData(false);
        console.log("=== API Call Complete ===");
      }
    };

    if (visible) {
      fetchProductRelationData();
    }
  }, [visible, selectedProducts, currentUser, selectedWorkspace, productRelationFunction, csFunctions]);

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
                    const isFocused = focusProductIds.includes(
                      product.productId
                    );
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
                          {product.label &&
                            product.label !== product.productId && (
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
                  {isLoadingApiData ? (
                    <div className={styles["prn-empty-table"]}>
                      Loading data from API...
                    </div>
                  ) : apiError ? (
                    <div className={styles["prn-empty-table"]}>
                      Error: {apiError}
                    </div>
                  ) : apiTableData.length === 0 ? (
                    <div className={styles["prn-empty-table"]}>
                      No product data available for the current selection
                    </div>
                  ) : (
                    <DataGrid
                      key="product-relations-datagrid"
                      dataSource={apiTableData}
                      columns={apiTableColumns}
                      showBorders={true}
                      showRowLines={true}
                      showColumnLines={true}
                      columnAutoWidth={true}
                      width="100%"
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
