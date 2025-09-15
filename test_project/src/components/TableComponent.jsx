import { HoverButton,ColorButton,AnimatedButton,GradientButton } from "./buttons/ButtonComponents";

import { useState } from "react";
import { useEffect } from "react";


export const TableComponent = ({ component }) => {
  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newUser, setNewUser] = useState({});
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const API_URL = component?.apiConfig?.url || "http://127.0.0.1:8000/api/users";
      const editModalConfig = component.editModal;
      const deleteModalConfig = component.deleteModal;


  // Show success message temporarily
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  // Fetch data from API (READ)
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Failed to load data: ${response.status}`);
      }
      
      let data = await response.json();
      
      // Handle different response structures
      if (Array.isArray(data)) {
        setTableData(data);
        setFilteredData(data);
      } else if (data.data && Array.isArray(data.data)) {
        setTableData(data.data);
        setFilteredData(data.data);
      } else {
        setTableData([]);
        setFilteredData([]);
      }
      
      setCurrentPage(1);
      setSearchTerm("");
      
    } catch (err) {
      setError(err.message);
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  // CREATE - Add new user
//   const addUser = async () => {
//     try {
//       const baseUrl = API_URL.endsWith('/') ? API_URL : API_URL + '/';
//       const response = await fetch(baseUrl, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(newUser),
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to add user: ${response.status}`);
//       }

//       const addedUser = await response.json();
//       showSuccess("User added successfully!");
//       setShowAddDialog(false);
//       setNewUser({});
//       fetchData(); // Refresh the table
//     } catch (err) {
//       alert(`Error adding user: ${err.message}`);
//     }
//   };

  // UPDATE - Edit user data
  const updateUser = async () => {
  if (!editingUser || !editModalConfig) return;

  // Get API info from JSON
  const apiConfig = editModalConfig.buttons.find(
    (btn) => btn.action === "update"
  )?.api;

  if (!apiConfig) return;

  try {
    // Construct proper URL (PATCH typically requires ID)
    const baseUrl = apiConfig.url.endsWith('/')
      ? apiConfig.url.slice(0, -1)
      : apiConfig.url;
    const response = await fetch(`${baseUrl}/${editingUser.id}/`, {
      method: apiConfig.method ,
      headers: apiConfig.headers ,
      body: JSON.stringify(editingUser),
    });

    if (!response.ok) {
      throw new Error(`${apiConfig.errorMessage}: ${response.status}`);
    }

    const updatedUser = await response.json();

    // Show success message from JSON
    if (apiConfig.successMessage) showSuccess(apiConfig.successMessage);

    // Close modal and reset
    setShowEditDialog(false);
    setEditingUser(null);

    // Refresh table if configured
    if (apiConfig.refreshTable && fetchData) fetchData();
  } catch (err) {
    alert(err.message);
  }
};


  // DELETE - Remove user
  const deleteUser = async () => {
  if (!userToDelete || !deleteModalConfig) return;

  // Get API info from JSON
  const apiConfig = deleteModalConfig.buttons.find(
    (btn) => btn.action === "delete"
  )?.api;

  if (!apiConfig) return;

  try {
    // Construct proper URL (DELETE typically requires ID)
    const baseUrl = apiConfig.url.endsWith('/')
      ? apiConfig.url.slice(0, -1)
      : apiConfig.url;
    const response = await fetch(`${baseUrl}/${userToDelete.id}/`, {
      method: apiConfig.method,
      headers: apiConfig.headers,
      body: JSON.stringify({ id: userToDelete.id }), // Optional: some APIs might need the ID in body
    });

    if (!response.ok) {
      throw new Error(`${apiConfig.errorMessage}: ${response.status}`);
    }

    // Show success message from JSON
    if (apiConfig.successMessage) showSuccess(apiConfig.successMessage);

    // Close modal and reset
    setShowDeleteDialog(false);
    setUserToDelete(null);

    // Refresh table if configured
    if (apiConfig.refreshTable && fetchData) fetchData();
  } catch (err) {
    alert(err.message);
  }
};

  // Load data when component mounts
  useEffect(() => {
    if (component?.apiConfig?.autoLoad !== false) {
      fetchData();
    }
  }, []);

  // Filter data based on search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredData(tableData);
      setCurrentPage(1);
      return;
    }

    const searchLower = searchTerm.toLowerCase();
    const filtered = tableData.filter(row => {
      return visibleColumns.some(col => {
        const columnKey = typeof col === 'string' ? col : col.key;
        const cellValue = getValue(row, columnKey);
        return String(cellValue || "").toLowerCase().includes(searchLower);
      });
    });

    setFilteredData(filtered);
    setCurrentPage(1);
  }, [searchTerm, tableData]);

  // Get value from object (handles nested properties like company.name)
  const getValue = (obj, path) => {
    if (typeof path === 'string' && path.includes('.')) {
      return path.split('.').reduce((current, key) => current?.[key], obj);
    }
    return obj[path];
  };

  // Set value in object (handles nested properties)
  const setValue = (obj, path, value) => {
    if (typeof path === 'string' && path.includes('.')) {
      const keys = path.split('.');
      const lastKey = keys.pop();
      const target = keys.reduce((current, key) => {
        if (!current[key]) current[key] = {};
        return current[key];
      }, obj);
      target[lastKey] = value;
    } else {
      obj[path] = value;
    }
  };

  // Start editing a user
  const startEditingUser = (user) => {
    setEditingUser({ ...user });
    

    setShowEditDialog(true);
  };

  // Handle edit field change
  const handleEditFieldChange = (fieldKey, value) => {
    const updatedUser = { ...editingUser };
    setValue(updatedUser, fieldKey, value);
    setEditingUser(updatedUser);
  };

  // Start delete confirmation
  const confirmDelete = (user) => {
    setUserToDelete(user);
    setShowDeleteDialog(true);
  };

  // Filter out disabled columns
  const visibleColumns = component?.columns?.filter(col => {
    if (typeof col === 'string') return true;
    return !col.disabled;
  }) || [];

  // Pagination
  const pageSize = component?.pagination?.pageSize || 5;
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = filteredData.slice(startIndex, endIndex);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Handle search input
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Clear search
  const clearSearch = () => {
    setSearchTerm("");
  };

  // Render buttons
  const renderButton = (btn) => {
    const handleClick = () => {
      if (btn.action === "refresh") {
        fetchData();
      } else if (btn.action === "add") {
        setShowAddDialog(true);
      } else if (btn.action === "export") {
        const dataStr = JSON.stringify(tableData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        const exportFileDefaultName = 'users_data.json';
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        showSuccess("Data exported successfully!");
      } else {
        alert(`${btn.label} action triggered`);
      }
    };
    
    const props = {
      onClick: handleClick,
      children: btn.label,
    };
    
    switch (btn.type) {
      case "hover":
        return <HoverButton key={btn.label} {...props} />;
      case "color":
        return <ColorButton key={btn.label} {...props} />;
      case "animated":
        return <AnimatedButton key={btn.label} {...props} />;
      case "gradient":
        return <GradientButton key={btn.label} {...props} />;
      default:
        return <HoverButton key={btn.label} {...props} />;
    }
  };

  // Render cell
  const renderCell = (row, column) => {
    const columnKey = typeof column === 'string' ? column : column.key;
    const cellValue = getValue(row, columnKey);

    return (
      <div className="p-2">
        {cellValue || ""}
      </div>
    );
  };

// ---------------------------
const tableConfig = component.table;
const paginationConfig = component.pagination;
const actionsConfig = tableConfig.actions;

// Helper function to handle action button clicks
const handleActionClick = (action, row) => {
  switch (action) {
    case 'edit':
      startEditingUser(row);
      break;
    case 'delete':
      confirmDelete(row);
      break;
    default:
      console.warn(`Unknown action: ${action}`);
  }
};
// --------------------------------------------------

  return (
    <div style={component?.styles} className="mb-6 overflow-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold">{component?.title || "Table"}</h2>
        
        {/* Success Message */}
        {successMessage && (
          <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-2 rounded-l">
            {successMessage}
          </div>
        )}
        
        {/* Action buttons */}
        {component?.buttons && (
          <div className="flex gap-2">
            {component.buttons.map(renderButton)}
          </div>
        )}
      </div>

      {/* Search bar */}
      {component?.search?.enabled !== false && (
        <div className="mb-4 flex gap-2 items-center">
          <input
            type="text"
            placeholder="Search in table..."
            value={searchTerm}
            onChange={handleSearch}
            className="px-3 py-2 border rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchTerm && (
            <button
              onClick={clearSearch}
              className="px-3 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Clear
            </button>
          )}
          {searchTerm && (
            <span className="text-sm text-gray-600">
              Found {filteredData.length} of {tableData.length} records
            </span>
          )}
        </div>
      )}

      {/* Add User Dialog */}
    

      {/* Edit User Dialog */}

{showEditDialog && editingUser && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div
      className="bg-white shadow-lg w-full max-h-[80vh] overflow-y-auto"
      style={editModalConfig.styles}
    >
      <h3 className="text-lg font-bold mb-4">{editModalConfig.title}</h3>

      {editModalConfig.fields.map((field) => {
        if (field.readOnly || field.disabled) {
          return (
            <div key={field.key} className="mb-3">
              <label className="block text-sm font-medium mb-1">
                {field.label}
              </label>
              <input
                type={field.type}
                value={getValue(editingUser, field.key) || ""}
                disabled
                className="w-full px-3 py-2 border rounded bg-gray-100"
              />
            </div>
          );
        }
        return (
          <div key={field.key} className="mb-3">
            <label className="block text-sm font-medium mb-1">
              {field.label}
            </label>
            <input
              type={field.type}
              value={getValue(editingUser, field.key) || ""}
              onChange={(e) =>
                handleEditFieldChange(field.key, e.target.value)
              }
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        );
      })}

      <div className="flex gap-2 justify-end mt-4">
        {editModalConfig.buttons.map((btn) => (
          <button
            key={btn.label}
            onClick={
              btn.action === "cancel"
                ? () => {
                    setShowEditDialog(false);
                    setEditingUser(null);
                  }
                : updateUser
            }
            style={{
              background: btn.styles.background,
              color: btn.styles.color
            }}
            className="px-4 py-2 rounded"
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  </div>
)}
      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && userToDelete && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
    <div 
      className="bg-white p-6 rounded-lg shadow-lg"
      style={{
        maxWidth: deleteModalConfig.styles.maxWidth,
        padding: deleteModalConfig.styles.padding,
        borderRadius: deleteModalConfig.styles.borderRadius
      }}
    >
      <h2 className="text-xl font-bold mb-4">
        {deleteModalConfig.title}
      </h2>
      
      <p className="mb-6">
        {deleteModalConfig.message.replace('{userName}', userToDelete?.name || userToDelete?.username)}
      </p>

      <div className="flex space-x-4">
        {deleteModalConfig.buttons.map((btn, index) => (
          <button
            key={index}
            onClick={btn.action === 'cancel' 
              ? () => {
                  setShowDeleteDialog(false);
                  setUserToDelete(null);
                }
              : deleteUser
            }
            style={{
              background: btn.styles.background,
              color: btn.styles.color
            }}
            className="px-4 py-2 rounded"
            onMouseEnter={(e) => {
              if (btn.styles.hoverBackground) {
                e.target.style.background = btn.styles.hoverBackground;
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.background = btn.styles.background;
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  </div>
)}

      {/* Loading state */}
      {loading && (
        <div className="text-center py-8">
          <p className="text-gray-600">Loading data...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="text-center py-8">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={fetchData}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Table */}
      {!loading && !error && filteredData.length > 0 && (
  <>
    <table className={tableConfig.styles.container}>
      <thead>
        <tr className={tableConfig.styles.header.row}>
          {visibleColumns.map((col) => (
            <th 
              key={typeof col === 'string' ? col : col.key} 
              className={tableConfig.styles.header.cell}
            >
              {typeof col === 'string' ? col : col.label}
            </th>
          ))}
          {actionsConfig.enabled && (
            <th className={tableConfig.styles.header.cell}>
              {actionsConfig.columnLabel}
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {currentData.map((row) => (
          <tr key={row.id} className={tableConfig.styles.body.row}>
            {visibleColumns.map((col) => (
              <td 
                key={typeof col === 'string' ? col : col.key} 
                className={tableConfig.styles.body.cell}
              >
                {renderCell(row, col)}
              </td>
            ))}
            {actionsConfig.enabled && (
              <td className={actionsConfig.styles.cell}>
                <div className={actionsConfig.styles.container}>
                  {actionsConfig.buttons.map((button, index) => (
                    <button
                      key={index}
                      onClick={() => handleActionClick(button.action, row)}
                      className={button.styles.base}
                      style={{
                        backgroundColor: button.styles.background,
                        color: button.styles.color
                      }}
                      onMouseEnter={(e) => {
                        if (button.styles.hoverBackground) {
                          e.target.style.backgroundColor = button.styles.hoverBackground;
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = button.styles.background;
                      }}
                    >
                      {button.label}
                    </button>
                  ))}
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>

    {/* Pagination Controls */}
    {paginationConfig.enabled !== false && totalPages > 1 && (
      <div className={paginationConfig.styles.container}>
        {paginationConfig.showInfo && (
          <div className={paginationConfig.styles.info}>
            {paginationConfig.labels.showingText
              .replace('{start}', startIndex + 1)
              .replace('{end}', Math.min(endIndex, filteredData.length))
              .replace('{total}', filteredData.length)
            }
            {searchTerm && paginationConfig.labels.filteredText.replace('{originalTotal}', tableData.length)}
          </div>
        )}
        
        <div className={paginationConfig.styles.controls}>
          <button
            onClick={goToPrevious}
            disabled={currentPage === 1}
            className={`${paginationConfig.styles.button.base} ${paginationConfig.styles.button.disabled} ${paginationConfig.styles.button.hover}`}
          >
            {paginationConfig.labels.previous}
          </button>
          
          <div className={paginationConfig.styles.pageNumbers}>
            {Array.from({ length: Math.min(totalPages, paginationConfig.maxVisiblePages) }, (_, i) => {
              let page;
              if (totalPages <= paginationConfig.maxVisiblePages) {
                page = i + 1;
              } else if (currentPage <= 3) {
                page = i + 1;
              } else if (currentPage >= totalPages - 2) {
                page = totalPages - (paginationConfig.maxVisiblePages - 1) + i;
              } else {
                page = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`${paginationConfig.styles.button.base} ${
                    currentPage === page 
                      ? paginationConfig.styles.button.active
                      : paginationConfig.styles.button.hover
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>
          
          <button
            onClick={goToNext}
            disabled={currentPage === totalPages}
            className={`${paginationConfig.styles.button.base} ${paginationConfig.styles.button.disabled} ${paginationConfig.styles.button.hover}`}
          >
            {paginationConfig.labels.next}
          </button>
        </div>
      </div>
    )}
  </>
)}

      {/* No data message */}
      {!loading && !error && filteredData.length === 0 && tableData.length > 0 && (
        <div className="text-center py-8 text-gray-500">
          No records found matching "{searchTerm}"
        </div>
      )}

      {/* Completely no data */}
      {!loading && !error && tableData.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No data available
        </div>
      )}
    </div>
  );
};