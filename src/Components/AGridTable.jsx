import { AllCommunityModule } from "ag-grid-community";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import React from "react";
import "./AGridTable.css";

const modules = [AllCommunityModule];

const NoRowsOverlay = () => (
  <span style={{ color: "#64748b", fontSize: 14 }}>
    No tasks yet — add one above!
  </span>
);

const AGridTable = ({ rowData, columnDefs, setRowData, mode = "dark" }) => {
  return (
    <AgGridProvider modules={modules}>
      <div
        className={`ag-grid-wrapper ${mode === "light" ? "ag-grid-light" : ""}`}
        style={{ height: rowData.length > 10 ? 560 : "auto" }}
      >
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          context={{ setRowData }}
          rowHeight={44}
          headerHeight={42}
          defaultColDef={{
            flex: 1,
            sortable: true,
            filter: true,
            resizable: true,
          }}
          sideBar={{
            toolPanels: [
              {
                id: "columns",
                labelDefault: "Columns",
                iconKey: "columns",
                toolPanel: "agColumnsToolPanel",
              },
            ],
            defaultToolPanel: "",
          }}
          pagination={rowData.length > 10}
          paginationPageSize={10}
          paginationPageSizeSelector={false}
          domLayout={rowData.length <= 10 ? "autoHeight" : "normal"}
          animateRows={true}
          noRowsOverlayComponent={NoRowsOverlay}
        />
      </div>
    </AgGridProvider>
  );
};

export default AGridTable;
