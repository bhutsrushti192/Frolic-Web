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
import { deleteEvent, getAllEvent, insertEvent, updateEvent } from "../Services/EventServices";

const Event = () => {
    const { user } = useAuth();

    const [eventData, setEventData] = useState([]);
    const [open, setOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);

    const [formData, setFormData] = useState({
        EventName: "",
        EventTagline: "",
        EventImage: "",
        EventDescription: "",
        GroupMinParticipants: "",
        GroupMaxParticipants: "",
        EventFees: "",
        EventFirstPrice: "",
        EventSecondPrice: "",
        EventThirdPrice: "",
        DepartmentID: "",
        EventCoOrdinatorID: "",
        EventMainStudentCoOrdinatorName: "",
        EventMainStudentCoOrdinatorPhone: "",
        EventMainStudentCoOrdinatorEmail: "",
        EventLocation: "",
        MaxGroupsAllowed: ""
    });

    useEffect(() => {
        getEvent();
    }, []);

    const handleOpen = (event = null) => {
        if (event) {
            setEditingEvent(event);
            setFormData({ ...event });
        } else {
            setEditingEvent(null);
            setFormData({
                EventName: "",
                EventTagline: "",
                EventImage: "",
                EventDescription: "",
                GroupMinParticipants: "",
                GroupMaxParticipants: "",
                EventFees: "",
                EventFirstPrice: "",
                EventSecondPrice: "",
                EventThirdPrice: "",
                DepartmentID: "",
                EventCoOrdinatorID: "",
                EventMainStudentCoOrdinatorName: "",
                EventMainStudentCoOrdinatorPhone: "",
                EventMainStudentCoOrdinatorEmail: "",
                EventLocation: "",
                MaxGroupsAllowed: ""
            });
        }
        setOpen(true);
    };

    const getEvent = async () => {
        try {
            const data = await getAllEvent();
            setEventData(data.events || []);
        } catch (err) {
            console.log(err);
        }
    };

    const handleClose = () => {
        setOpen(false);
        setEditingEvent(null);
    };

    const handleDelete = async (id) => {
        await deleteEvent(id);
        await getEvent();
    };

    const handleSubmit = async () => {
        const body = {
            ...formData,
            EventCoOrdinatorID: user?._id
        };

        if (editingEvent) {
            await updateEvent(editingEvent._id, body);
        } else {
            await insertEvent(body);
        }

        await getEvent();
        setOpen(false);
    };

    return (
        <Container maxWidth="xl">
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>

                {/* HEADER */}
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                    <Typography variant="h4" fontWeight="bold">
                        Event Management
                    </Typography>

                    {user?.isAdmin && (
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => handleOpen()}
                            sx={{ borderRadius: 2 }}
                        >
                            Add Event
                        </Button>
                    )}
                </Box>

                {/* TABLE WITH SCROLL */}
                <Box sx={{ width: "100%", overflowX: "auto" }}>
                    <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                        <Table sx={{ minWidth: 1500 }}>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                                    <TableCell><b>Name</b></TableCell>
                                    <TableCell><b>Tagline</b></TableCell>
                                    <TableCell><b>Image</b></TableCell>
                                    <TableCell><b>Description</b></TableCell>
                                    <TableCell><b>Min</b></TableCell>
                                    <TableCell><b>Max</b></TableCell>
                                    <TableCell><b>Fees</b></TableCell>
                                    <TableCell><b>1st</b></TableCell>
                                    <TableCell><b>2nd</b></TableCell>
                                    <TableCell><b>3rd</b></TableCell>
                                    <TableCell><b>DID</b></TableCell>
                                    <TableCell><b>CID</b></TableCell>
                                    <TableCell><b>Name</b></TableCell>
                                    <TableCell><b>Phone</b></TableCell>
                                    <TableCell><b>Email</b></TableCell>
                                    <TableCell><b>Location</b></TableCell>
                                    <TableCell><b>Max Group</b></TableCell>
                                    {user?.isAdmin && <TableCell><b>Actions</b></TableCell>}
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {eventData.map((event) => (
                                    <TableRow key={event._id}>
                                        <TableCell>{event.EventName}</TableCell>
                                        <TableCell>{event.EventTagline}</TableCell>
                                        <TableCell>{event.EventImage}</TableCell>
                                        <TableCell>{event.EventDescription}</TableCell>
                                        <TableCell>{event.GroupMinParticipants}</TableCell>
                                        <TableCell>{event.GroupMaxParticipants}</TableCell>
                                        <TableCell>{event.EventFees}</TableCell>
                                        <TableCell>{event.EventFirstPrice}</TableCell>
                                        <TableCell>{event.EventSecondPrice}</TableCell>
                                        <TableCell>{event.EventThirdPrice}</TableCell>
                                        <TableCell>{event.DepartmentID}</TableCell>
                                        <TableCell>{event.EventCoOrdinatorID}</TableCell>
                                        <TableCell>{event.EventMainStudentCoOrdinatorName}</TableCell>
                                        <TableCell>{event.EventMainStudentCoOrdinatorPhone}</TableCell>
                                        <TableCell>{event.EventMainStudentCoOrdinatorEmail}</TableCell>
                                        <TableCell>{event.EventLocation}</TableCell>
                                        <TableCell>{event.MaxGroupsAllowed}</TableCell>

                                        {user?.isAdmin && (
                                            <TableCell>
                                                <IconButton
                                                    color="primary"
                                                    onClick={() => handleOpen(event)}
                                                    sx={{ bgcolor: "#e3f2fd", mr: 1 }}
                                                >
                                                    <EditIcon />
                                                </IconButton>

                                                <IconButton
                                                    color="error"
                                                    onClick={() => handleDelete(event._id)}
                                                    sx={{ bgcolor: "#ffebee" }}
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
                </Box>

                {/* DIALOG */}
                <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
                    <DialogTitle>
                        {editingEvent ? "Edit Event" : "Add Event"}
                    </DialogTitle>

                    <DialogContent>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: 2,
                                mt: 1,
                            }}
                        >
                            {Object.keys(formData).map((key) => (
                                <TextField
                                    key={key}
                                    label={key}
                                    value={formData[key]}
                                    onChange={(e) =>
                                        setFormData({ ...formData, [key]: e.target.value })
                                    }
                                    fullWidth
                                />
                            ))}
                        </Box>
                    </DialogContent>

                    <DialogActions>
                        <Button onClick={handleClose}>Cancel</Button>
                        <Button onClick={handleSubmit} variant="contained">
                            {editingEvent ? "Update" : "Create"}
                        </Button>
                    </DialogActions>
                </Dialog>

            </Paper>
        </Container>
    );
};

export default Event;