import { useState, useEffect } from "react";
import {
  Container, Typography, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Box
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useAuth } from "../context/AuthProvider";
import { getAllUsers, updateUser, deleteUser } from "../services/UserServices";

const Users = () => {
  const { user, token } = useAuth();

  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    UserName: "",
    PhoneNumber: "",
  });

  useEffect(() => {
    if (user?.isAdmin) fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers(token);
      setUsers(data.users || []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleOpen = (u) => {
    setEditingUser(u);
    setFormData({
      UserName: u.UserName,
      PhoneNumber: u.PhoneNumber,
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = async () => {
    await updateUser(editingUser._id, formData, token);
    fetchUsers();
    handleClose();
  };

  const handleDelete = async (id) => {
    await deleteUser(id, token);
    fetchUsers();
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Users
      </Typography>

      {/* TABLE */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Admin</TableCell>
              {user?.isAdmin && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((u) => (
              <TableRow key={u._id}>
                <TableCell>{u.UserName}</TableCell>
                <TableCell>{u.EmailAddress}</TableCell>
                <TableCell>{u.PhoneNumber}</TableCell>
                <TableCell>{u.isAdmin ? "Yes" : "No"}</TableCell>

                {user?.isAdmin && (
                  <TableCell>
                    <IconButton onClick={() => handleOpen(u)}>
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      color="error"
                      onClick={() => handleDelete(u._id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* DIALOG */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Update User</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            margin="normal"
            label="User Name"
            value={formData.UserName}
            onChange={(e) =>
              setFormData({ ...formData, UserName: e.target.value })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            label="Phone Number"
            value={formData.PhoneNumber}
            onChange={(e) =>
              setFormData({ ...formData, PhoneNumber: e.target.value })
            }
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Users;