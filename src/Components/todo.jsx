import React, { useMemo, useState } from "react";
import {
  Box,
  TextField,
  IconButton,
  Typography,
  Button,
  useTheme,
  CircularProgress,
} from "@mui/material";
import { Add, Delete, Edit, CheckCircle, DarkMode, LightMode } from "@mui/icons-material";
import AGridTable from "./AGridTable";
import { useColorMode } from "../ThemeContext";
import {
  useGetTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useCompleteTodoMutation,
  useDeleteTodoMutation,
} from "../store/todoApi";
import { getDate } from "../common/utilis";

const TodoComponent = () => {
  const theme = useTheme();
  const { mode, toggleColorMode } = useColorMode();
  const isDark = mode === "dark";

  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);

  const { data: todos = [], isLoading, isError } = useGetTodosQuery();
  const [createTodo] = useCreateTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [completeTodo] = useCompleteTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const finalData = useMemo(()=>{

    const data = todos?.data || [];

    return data?.map((item) => {
      const createdDate = item?.createdAt ? getDate(item?.createdAt) : '-'
      const updatedDate = item?.updatedAt ? getDate(item?.updatedAt) : '-'

      return{
        ...item,
        createdAt:createdDate,
        updatedAt:updatedDate

      }
    })

  },[todos])

  const handleAdd = async () => {
    if (!newTask.trim()) return;
    await createTodo({ body: newTask.trim() });
    setNewTask("");
  };

  const handleSubmit = () => {
    if (editingId) {
      handleEditSave();
    } else {
      handleAdd();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape" && editingId) handleEditCancel();
  };

  const StatusBadge = ({ value }) => {
    const isDone = value === true;
    const color = isDone ? "#22c55e" : "#f59e0b";
    const label = isDone ? "DONE" : "IN_PROGRESS";

    return (
      <span
        style={{
          padding: "6px 12px",
          borderRadius: "20px",
          backgroundColor: `${color}20`,
          color: color,
          fontWeight: "bold",
          fontSize: "12px",
        }}
      >
        {label}
      </span>
    );
  };

  const handleEditStart = (data) => {
    setEditingId(data.id);
    setNewTask(data.body);
  };

  const handleEditSave = async () => {
    if (!newTask.trim()) return;
    await updateTodo({ id: editingId, body: newTask.trim() });
    setEditingId(null);
    setNewTask("");
  };

  const handleComplete = async (id) => {
    await completeTodo(id);
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setNewTask("");
  };

  const ActionButtons = (props) => {
    const { data } = props;
    const isCompleted = data.completed === true;

    return (
      <div style={{ display: "flex", gap: "6px" }}>
        <IconButton
          size="small"
          color="primary"
          disabled={isCompleted}
          onClick={() => handleEditStart(data)}
        >
          <Edit fontSize="small" />
        </IconButton>

        <IconButton
          size="small"
          color="success"
          disabled={isCompleted}
          onClick={() => handleComplete(data.id)}
        >
          <CheckCircle fontSize="small" />
        </IconButton>

        <IconButton
          size="small"
          color="error"
          disabled={isCompleted}
          onClick={() => deleteTodo(data.id)}
        >
          <Delete fontSize="small" />
        </IconButton>
      </div>
    );
  };

  const colDefs = [
    {
      headerName: "ID",
      field: "id",
      maxWidth: 90,
      cellStyle: { fontWeight: "bold" },
    },
    {
      headerName: "Task",
      field: "body",
      cellStyle: { fontWeight: 500 },
    },
    {
      headerName: "Status",
      field: "completed",
      cellRenderer: (params) => <StatusBadge value={params.value} />,
    },

    {
      headerName: "Created Date",
      field: "createdAt",
      cellStyle: { color: "#94a3b8" },
    },
    {
      headerName: "Updated Date",
      field: "updatedAt",
      cellStyle: { color: "#94a3b8" },
    },
    {
      headerName: "Actions",
      field: "actions",
      cellRenderer: ActionButtons,
      minWidth: 200,
      sortable: false,
      filter: false,
      resizable: false,
    },
  ];

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isDark
            ? "linear-gradient(135deg, #0f172a, #1e293b)"
            : "linear-gradient(135deg, #f1f5f9, #e2e8f0)",
        }}
      >
        <CircularProgress sx={{ color: isDark ? "#22d3ee" : "#0891b2" }} />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isDark
            ? "linear-gradient(135deg, #0f172a, #1e293b)"
            : "linear-gradient(135deg, #f1f5f9, #e2e8f0)",
        }}
      >
        <Typography color="error">Failed to load todos. Is the API running?</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: isDark
          ? "linear-gradient(135deg, #0f172a, #1e293b)"
          : "linear-gradient(135deg, #f1f5f9, #e2e8f0)",
        color: theme.palette.text.primary,
        p: 4,
        display: "flex",
        justifyContent: "center",
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      <Box sx={{ width: "1100px", maxWidth: "95vw" }}>
        {/* Theme Toggle */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <IconButton
            onClick={toggleColorMode}
            sx={{
              color: isDark ? "#22d3ee" : "#0891b2",
              bgcolor: isDark ? "rgba(34,211,238,0.1)" : "rgba(8,145,178,0.1)",
              "&:hover": {
                bgcolor: isDark ? "rgba(34,211,238,0.2)" : "rgba(8,145,178,0.2)",
              },
            }}
          >
            {isDark ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Box>

        {/* Input */}
        <Box sx={{ display: "flex", mb: 3, gap: 2 }}>
          <TextField
            fullWidth
            placeholder="Add a task..."
            variant="filled"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={handleKeyDown}
            sx={{
              bgcolor: isDark ? "#1e293b" : "#ffffff",
              borderRadius: 1,
              input: { color: theme.palette.text.primary },
              "& .MuiFilledInput-root": {
                bgcolor: isDark ? "#1e293b" : "#ffffff",
                "&:hover": { bgcolor: isDark ? "#253449" : "#f8fafc" },
                "&.Mui-focused": { bgcolor: isDark ? "#253449" : "#f8fafc" },
              },
            }}
          />
          <Button
            variant="contained"
            startIcon={editingId ? <Edit /> : <Add />}
            onClick={handleSubmit}
            sx={{
              background: isDark
                ? "linear-gradient(135deg, #06b6d4, #22d3ee)"
                : "linear-gradient(135deg, #0891b2, #06b6d4)",
              color: isDark ? "#0f172a" : "#ffffff",
              fontWeight: 700,
              px: 3,
              "&:hover": {
                background: isDark
                  ? "linear-gradient(135deg, #22d3ee, #67e8f9)"
                  : "linear-gradient(135deg, #06b6d4, #22d3ee)",
              },
            }}
          >
            {editingId ? "Update" : "Add"}
          </Button>
        </Box>

        {/* Title */}
        <Typography
          variant="h5"
          align="center"
          sx={{
            color: isDark ? "#22d3ee" : "#0891b2",
            mb: 2,
            fontWeight: "bold",
            letterSpacing: 1,
          }}
        >
          TODAY'S TASKS
        </Typography>

        {/* Task List */}
        <AGridTable rowData={finalData} columnDefs={colDefs} mode={mode} />
      </Box>
    </Box>
  );
};

export default TodoComponent;
