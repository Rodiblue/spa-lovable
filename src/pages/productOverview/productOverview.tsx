import React from "react";
import styles from "./productOverview.module.scss";
import { MynrButton } from "../../components/templates/mynrButton/mynrButton";
import ExportIcon from "./../../assets/icons/export-20.svg?react";
import { DataGrid } from "devextreme-react";
import {
  Column,
  DataGridRef,
  Pager,
  Paging,
} from "devextreme-react/cjs/data-grid";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/reducers";
import { IProductOverviewState } from "../../redux/reducers/productOverview.reducer";
import { FilteringSelectBox } from "../../components/pages/productOverview/filteringSelectBox/filteringSelectBox";
import CheckIcon from "./../../assets/icons/Check-18.svg?react";
import {
  IDecisionPoolObject,
  IDecisionPoolState,
} from "../../redux/reducers/decisionPool.reducer";
import DecisionPoolIcon from "./../../assets/sideMenu/BoxArrowDown-20.svg?react";
import TreeStructureIcon from "./../../assets/icons/product-overview/tree-structure-icon.svg?react";
import { TableColumnsSelectBox } from "../../components/pages/productOverview/tableColumnsSelectBox/tableColumnsSelectBox";
import {
  ProductRelationsNetwork,
  ProductRelationSelectionItem,
} from "../../components/pages/productOverview/productRelationsNetwork/ProductRelationsNetwork";
import { _t } from "../../localization";

type ProductOverviewRow = {
  _uuid?: string;
  [key: string]: unknown;
};

export const ProductOverviewPage: React.FC = () => {
  const dataGridRef: React.Ref<DataGridRef<object, string>> = React.createRef();
  //REDUX
  const filteringProductOverviewData = useSelector(
    (state: RootState) =>
      ((state.productOverview as IProductOverviewState)
        .filteringProductOverviewData ?? []) as ProductOverviewRow[]
  );
  const isLoadingInProductOverview: boolean = useSelector(
    (state: RootState) =>
      (state.productOverview as IProductOverviewState).isLoading
  );
  const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector(
    (state: RootState) =>
      (state.decisionPool as IDecisionPoolState).decisionPoolDataMap
  );
  const allTableColumns: string[] = useSelector(
    (state: RootState) =>
      (state.productOverview as IProductOverviewState).allTableColumns
  );
  // STATE
  const [isProductRelationsPopupVisible, setIsProductRelationsPopupVisible] =
    React.useState<boolean>(false);
  const [selectedProductIds, setSelectedProductIds] = React.useState<
    Set<string>
  >(new Set());

  const getProductId = React.useCallback((item: ProductOverviewRow): string => {
    if (!item || typeof item !== "object") {
      return "";
    }
    const candidate =
      item.product_id ??
      item.productId ??
      item.object_id ??
      item.objectId ??
      item.id ??
      item._uuid;
    if (candidate === undefined || candidate === null) {
      return "";
    }
    return String(candidate);
  }, []);

  const selectedProductsForRelations = React.useMemo<
    ProductRelationSelectionItem[]
  >(() => {
    if (selectedProductIds.size === 0) {
      return [];
    }
    const next: ProductRelationSelectionItem[] = [];
    const seenUuid = new Set<string>();
    filteringProductOverviewData.forEach((item: ProductOverviewRow) => {
      if (!item || typeof item !== "object") {
        return;
      }
      const uuid = item._uuid;
      if (!uuid || seenUuid.has(uuid) || !selectedProductIds.has(uuid)) {
        return;
      }
      const productId = getProductId(item) || uuid;
      next.push({
        uuid,
        productId,
        label:
          typeof item.name === "string"
            ? item.name
            : typeof item.description === "string"
            ? item.description
            : undefined,
        data: item,
      });
      seenUuid.add(uuid);
    });
    return next;
  }, [
    filteringProductOverviewData,
    selectedProductIds,
    getProductId,
  ]);

  // METHODS

  const onExportButtonClick = () => {
    if (
      !isLoadingInProductOverview &&
      filteringProductOverviewData.length !== 0
    ) {
      const headerRow: string[] = [];
      const firstRow = filteringProductOverviewData[0];
      if (firstRow) {
        Object.keys(firstRow).forEach((key, index) => {
          if (index !== 6) {
            headerRow.push(key);
          }
        });
      }
      const exportRows: string[] = [headerRow.join(",")];
      filteringProductOverviewData.forEach((row) => {
        const serializedRow = Object.values(row).reduce<string[]>(
          (accumulator, value, index) => {
            if (index !== 6) {
              const cellValue =
                value === null || value === undefined ? "" : String(value);
              accumulator.push(cellValue);
            }
            return accumulator;
          },
          []
        );
        exportRows.push(serializedRow.join(","));
      });
      const exportData = exportRows.join("\n");
      const CSVFile = new Blob([exportData], { type: "text/csv" });
      const tempLink = document.createElement("a");
      tempLink.download = "Decision_Pool_Data.csv";
      const url = window.URL.createObjectURL(CSVFile);
      tempLink.href = url;
      tempLink.style.display = "none";
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    }
  };

  const onProductRelationsButtonClick = () => {
    setIsProductRelationsPopupVisible(true);
  };

  const onProductRelationsPopupClose = () => {
    setIsProductRelationsPopupVisible(false);
  };

  const toggleSelectAll = () => {
    if (selectedProductIds.size === filteringProductOverviewData.length) {
      setSelectedProductIds(new Set());
    } else {
      const allIds = new Set<string>();
      filteringProductOverviewData.forEach((item) => {
        if (typeof item._uuid === "string") {
          allIds.add(item._uuid);
        }
      });
      setSelectedProductIds(allIds);
    }
  };

  const toggleProductSelection = (uuid: string) => {
    setSelectedProductIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(uuid)) {
        newSet.delete(uuid);
      } else {
        newSet.add(uuid);
      }
      return newSet;
    });
  };

  const selectedHeaderCellRender = () => {
    const allSelected =
      selectedProductIds.size === filteringProductOverviewData.length &&
      filteringProductOverviewData.length > 0;

    return (
      <div
        className={`${styles["selected-check-box"]} ${
          allSelected ? styles["checked"] : ""
        }`}
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          toggleSelectAll();
        }}
        style={{ cursor: "pointer" }}
      >
        <div className={styles["icon-container"]}>
          <CheckIcon />
        </div>
      </div>
    );
  };

  const selectedCellRender = (element: any) => {
    const uuid = element.data?._uuid;
    const isSelected = uuid && selectedProductIds.has(uuid);

    return (
      <div
        className={`${styles["selected-check-box"]} ${
          isSelected ? styles["checked"] : ""
        }`}
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          e.preventDefault();
          if (uuid) {
            toggleProductSelection(uuid);
          }
        }}
        style={{ cursor: "pointer" }}
      >
        <div className={styles["icon-container"]}>
          <CheckIcon />
        </div>
      </div>
    );
  };

  const idCellRender = (value: any) => {
    return (
      <div className={styles["id-cell-content"]}>
        {decisionPoolDataMap.has(value.data.object_id) && (
          <div className={styles["decision-pool-icon-container"]}>
            <DecisionPoolIcon />
          </div>
        )}
        <div className={styles["id-cell-text"]}>{value.value}</div>
      </div>
    );
  };

  const onRowPrepared = (e: any) => {
    if (e.rowType === "data") {
      const uuid = e.data?._uuid;
      if (uuid && selectedProductIds.has(uuid)) {
        e.rowElement.classList.add("dx-selection");
        e.rowElement.style.backgroundColor = "rgba(51, 122, 183, 0.1)";
      }
    }
  };

  const onRowClick = (e: any) => {
    if (e.rowType === "data") {
      const uuid = e.data?._uuid;
      if (uuid) {
        toggleProductSelection(uuid);
      }
    }
  };

  const TableColumns = () => {
    const tableColumns: JSX.Element[] = [];
    tableColumns.push(
      <Column
        key={0}
        caption={"Impact"}
        dataField={"selected"}
        alignment="left"
        headerCellRender={selectedHeaderCellRender}
        cellRender={selectedCellRender}
        width={"44.5px"}
        allowSorting={false}
      />
    );
    allTableColumns.forEach((tableColumnName: string, index: number) => {
      if (tableColumnName === "status") {
        tableColumns.push(
          <Column
            key={index + 1}
            allowSorting={true}
            caption={tableColumnName}
            dataField={tableColumnName}
            alignment="left"
            minWidth={120}
            width={"auto"}
          />
        );
      } else if (tableColumnName === "object_id") {
        tableColumns.push(
          <Column
            key={index + 1}
            allowSorting={true}
            caption={tableColumnName}
            dataField={tableColumnName}
            alignment="left"
            cellRender={idCellRender}
            minWidth={120}
            width={"auto"}
          />
        );
      } else if (tableColumnName !== "sdafk" && tableColumnName !== "qoiwoi") {
        tableColumns.push(
          <Column
            key={index + 1}
            allowSorting={true}
            caption={tableColumnName}
            dataField={tableColumnName}
            alignment="left"
            minWidth={120}
            width={"auto"}
          />
        );
      }
    });
    return tableColumns;
  };

  const TableLoader = React.useMemo(() => {
    if (isLoadingInProductOverview) {
      return (
        <div className={styles["loading-space"]}>
          <div className={styles["loader-container"]}>
            <div className={styles["loading-text"]}>Loading</div>
            <div className={styles["loading-line-one"]}></div>
            <div className={styles["loading-line-two"]}></div>
          </div>
        </div>
      );
    } else {
      return <></>;
    }
  }, [isLoadingInProductOverview]);

  const resizeFunc = () => {
    const sideMenuComponent = document.getElementById("side-menu-1040391");
    const productOverviewPageComponent = document.getElementById(
      "product-overview-page-23010833"
    );
    if (sideMenuComponent !== null && productOverviewPageComponent !== null) {
      productOverviewPageComponent!.style.width = `calc(100vw - ${
        sideMenuComponent!.offsetWidth
      }px)`;
    }
  };

  React.useEffect(() => {
    resizeFunc();
    window.addEventListener("resize", resizeFunc);
    return () => {
      window.removeEventListener("resize", resizeFunc);
    };
  }, []);

  // Debug: Log selected products
  React.useEffect(() => {
    const selectedIdsArray = Array.from(selectedProductIds);
    if (selectedIdsArray.length === 0) {
      console.log("Selected product IDs:", []);
      return;
    }
    const productIds = filteringProductOverviewData
      .filter((item: any) => item?._uuid && selectedProductIds.has(item._uuid))
      .map((item: any) => getProductId(item))
      .filter((id: string) => id);
    console.log("Selected product IDs:", productIds);
  }, [selectedProductIds, filteringProductOverviewData, getProductId]);

  return (
    <div
      className={styles["product-overview-page"]}
      id={"product-overview-page-23010833"}
    >
      <div className={styles["tools-row"]}>
        <div className={styles["before-part"]}>
          <FilteringSelectBox />
        </div>
        <div className={styles["after-part"]}>
          {selectedProductIds.size > 0 && (
            <div className={styles["selection-toolbar"]}>
              <div className={styles["selected-count"]}>
                {selectedProductIds.size} selected
              </div>
              <MynrButton
                text={_t("product_relations_button")}
                buttonStyle="secondary"
                buttonColor="primary-color"
                onClick={onProductRelationsButtonClick}
                icon={<TreeStructureIcon />}
                buttonSize="small"
              />
            </div>
          )}
          <MynrButton
            text="Export"
            buttonStyle="secondary"
            buttonColor="primary-color"
            onClick={onExportButtonClick}
            icon={<ExportIcon />}
            buttonSize="small"
            disabled={selectedProductIds.size === 0}
          />
          <TableColumnsSelectBox />
        </div>
      </div>
      <div className={styles["table-border-container"]}>
        <div className={styles["table-container"]}>
          {TableLoader}
          <DataGrid
            ref={dataGridRef}
            id={"product-overview-table-34100982"}
            height={"100%"}
            showBorders={false}
            dataSource={filteringProductOverviewData}
            columnAutoWidth={true}
            onRowPrepared={onRowPrepared}
            onRowClick={onRowClick}
          >
            <Paging defaultPageSize={50} />
            <Pager
              visible={true}
              showPageSizeSelector={true}
              allowedPageSizes={[20, 50, 100, 500]}
              showInfo={true}
            ></Pager>
            {TableColumns()}
          </DataGrid>
        </div>
      </div>

      <ProductRelationsNetwork
        visible={isProductRelationsPopupVisible}
        onClose={onProductRelationsPopupClose}
        selectedProducts={selectedProductsForRelations}
      />
    </div>
  );
};
