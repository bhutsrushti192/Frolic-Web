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
import { deleteDepartment, getAllDepartment, insertDepartment, updateDepartment } from "../Services/DepartmentServices";


const Department = () => {
    const { user } = useAuth();

    const [deptData, setDeptData] = useState([]);
    const [open, setOpen] = useState(false);
    const [editingDept, setEditingDept] = useState(null);

    const [formData, setFormData] = useState({
        Name: "",
        Image: "",
        Desc: "",
        DCid: "",
        Iid: ""
    });

    // 🔹 Fetch Institutes
    useEffect(() => {
        getDepartment();
    }, []);

    const handleOpen = (dept = null) => {
        if (dept) {
            setEditingDept(dept)
            setFormData({
                Name: dept.DepartmentName,
                Image: dept.DepartmentImage,
                Desc: dept.DepartmentDescription,
                Iid: dept.InstituteID,
                DCid: dept.DepartmentCoOrdinatorID,
            })
        }
        else {
            setEditingDept(null);
            setFormData({
                Name: "",
                Image: "",
                Desc: "",
                DCid: "",
                Iid: ""
            })
        }
        setOpen(true)
    }

    const getDepartment = async () => {
        try {
            const data = await getAllDepartment();
            setDeptData(data.departments || []);
        } catch (err) {
            console.log(err);
        }
    };

    // 🔹 Close Dialog
    const handleClose = () => {
        setOpen(false);
        setEditingDept(null);
        setFormData({
            Name: "",
            Image: "",
            Desc: "",
            DCid: "",
            Iid:""
        });
    };

    const handleDelete = async (id) => {
        await deleteDepartment(id)
        await getDepartment();

    }
    const handleSubmit = async () => {
        // setOpen(false);
        const body = {
            DepartmentName: formData.Name,
            DepartmentImage: formData.Image,
            DepartmentDescription: formData.Desc,
            InstituteID: formData.Iid,
            DepartmentCoOrdinatorID: user._id,
        };
        if (editingDept) {
            await updateDepartment(editingDept._id, body);
            //await getDepartment();
        }
        else {
            await insertDepartment(body);
            //await getDepartment();
        }
        await getDepartment();
        setOpen(false);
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
                <Typography variant="h4">Department</Typography>

                {user?.isAdmin && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => handleOpen()}
                    >
                        Add Department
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
                            <TableCell>InstituteId</TableCell>
                             <TableCell>DepartmentCoordinatorId</TableCell>
                            {user?.isAdmin && <TableCell>Actions</TableCell>}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {deptData.map((dept) => (
                            <TableRow key={dept._id}>
                                <TableCell>{dept.DepartmentName}</TableCell>
                                <TableCell>{dept.DepartmentImage}</TableCell>
                                <TableCell>{dept.DepartmentDescription}</TableCell>
                                <TableCell>{dept.InstituteID}</TableCell>
                                <TableCell>{dept.DepartmentCoOrdinatorID}</TableCell>


                                {user?.isAdmin && (
                                    <TableCell>
                            
                                        {(user.isAdmin) && (
                                            <IconButton
                                                color="primary"
                                                onClick={() => handleOpen(dept)}
                                            >
                                                <EditIcon />
                                            </IconButton>
                                        )}
                                        {user.isAdmin && (
                                            <IconButton
                                                color="error"
                                                onClick={() => handleDelete(dept._id)}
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
                <DialogTitle>Add Department</DialogTitle>

                <DialogContent>
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Department Name"
                        value={formData.Name}
                        onChange={(e) =>
                            setFormData({ ...formData, Name: e.target.value })
                        }
                        required
                    />

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Department Image"
                        value={formData.Image}
                        onChange={(e) =>
                            setFormData({ ...formData, Image: e.target.value })
                        }
                    />

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Department Description"
                        value={formData.Desc}
                        onChange={(e) =>
                            setFormData({ ...formData, Desc: e.target.value })
                        }
                        required
                    />

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Institute ID"
                        value={formData.Iid}
                        onChange={(e) =>
                            setFormData({ ...formData, Iid: e.target.value })
                        }
                        required
                    />
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Department CoOrdinatorID"
                        value={formData.DCid}
                        onChange={(e) =>
                            setFormData({ ...formData, DCid: e.target.value })
                        }
                        required
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>

                    <Button onClick={handleSubmit} variant="contained">
                        {editingDept ? "Update" : "Create"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default Department;