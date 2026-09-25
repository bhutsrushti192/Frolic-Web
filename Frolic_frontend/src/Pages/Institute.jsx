import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useAuth } from "../context/AuthProvider";
import { deleteInstitute, getAll, insertInstitute, updateInstitute } from "../services/InstituteServices";

const Institute = () => {
  const { user } = useAuth();

  const [instituteData, setInstituteData] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);

  const [formData, setFormData] = useState({
    Name: "",
    Image: "",
    Desc: "",
    Cid: ""
  });

  // 🔹 Fetch Institutes
  useEffect(() => {
    getInstitute();
  }, []);

  const handleOpen = (insti = null) => {
    if (insti) {
      setEditingTable(insti)
      setFormData({
        Name: insti.InstituteName,
        Image: insti.InstituteImage,
        Desc: insti.InstituteDescription,
        Cid: user._id,
      })
    }
    else {
      setEditingTable(null);
      setFormData({
        Name: "",
        Image: "",
        Desc: "",
        Cid: ""
      })
    }
    setOpen(true)
  }

  const getInstitute = async () => {
    try {
      const data = await getAll();
      setInstituteData(data.institutes || []);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔹 Close Dialog
  const handleClose = () => {
    setOpen(false);
    setEditingTable(null);
    setFormData({
      Name: "",
      Image: "",
      Desc: "",
      Cid: ""
    });
  };

  const handleDelete = async (id) =>{
   await deleteInstitute(id)
   getInstitute();

  }
  const handleSubmit = async () => {
    setOpen(false);
    const body = {
      InstituteName: formData.Name,
      InstituteImage: formData.Image,
      InstituteDescription: formData.Desc,
      InstituteCoOrdinatorID: user._id, 
    };
    if (editingTable) {
      await updateInstitute(editingTable._id,body);
      getInstitute();
    }
    else {
      await insertInstitute(body);
      getInstitute();
    }

  };

  return (
    <Container>
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4">Institute</Typography>

        {user?.isAdmin && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpen()}
          >
            Add Institute
          </Button>
        )}
      </Box>

      {/* TABLE */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Coordinator</TableCell>
              {user?.isAdmin && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {instituteData.map((insti) => (
              <TableRow key={insti._id}>
                <TableCell>{insti.InstituteName}</TableCell>
                <TableCell>{insti.InstituteImage}</TableCell>
                <TableCell>{insti.InstituteDescription}</TableCell>
                <TableCell>{insti.InstituteCoOrdinatorID}</TableCell>

                {user?.isAdmin && (
                  <TableCell>
                    {/* <IconButton color="primary">
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error">
                      <DeleteIcon />
                    </IconButton> */}
                    {(user.isAdmin) && (
                      <IconButton
                        color="primary"
                        onClick={() => handleOpen(insti)}
                      >
                        <EditIcon />
                      </IconButton>
                    )}
                    {user.isAdmin && (
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(insti._id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* DIALOG */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add Institute</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            margin="normal"
            label="Institute Name"
            value={formData.Name}
            onChange={(e) =>
              setFormData({ ...formData, Name: e.target.value })
            }
            required
          />

          <TextField
            fullWidth
            margin="normal"
            label="Institute Image"
            value={formData.Image}
            onChange={(e) =>
              setFormData({ ...formData, Image: e.target.value })
            }
          />

          <TextField
            fullWidth
            margin="normal"
            label="Institute Description"
            value={formData.Desc}
            onChange={(e) =>
              setFormData({ ...formData, Desc: e.target.value })
            }
            required
          />

          <TextField
            fullWidth
            margin="normal"
            label="Institute cid"
            value={formData.Cid}
            onChange={(e) =>
              setFormData({ ...formData, Cid: e.target.value })
            }
            required
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>

          <Button onClick={handleSubmit} variant="contained">
            {editingTable ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Institute;




